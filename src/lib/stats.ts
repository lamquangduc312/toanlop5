import { EXAMS, QUESTION_MAP, subjectOfTopic, TOPICS, topicsOf, topicTrack } from '../mockData';
import type { Attempt, MathTrack, MistakeId, Stats, Subject, TopicLevel, TopicStat } from '../types';
import { detectMistake } from './mistakes';

/** Chủ đề con → chủ đề cha; chủ đề cũ 'loi-van' cũng là cha của chính nó */
const PARENT: Record<string, string> = Object.fromEntries(TOPICS.map((t) => [t.id, t.parent ?? t.id]));
const HAS_CHILDREN = new Set(TOPICS.flatMap((t) => (t.parent ? [t.parent] : [])));

/** Chỉ tính N câu gần nhất của mỗi chủ đề để thấy được sự tiến bộ */
const RECENT_WINDOW = 30;
/** Cần làm ít nhất ngần này câu của chủ đề mới xếp mức thành thạo (ít hơn: "Đang luyện") */
export const MIN_SAMPLE = 8;
/** Số câu sai gần nhất dùng để thống kê lỗi hay mắc */
const MISTAKE_WINDOW = 120;

function levelOf(accuracy: number | null, count: number): TopicLevel {
  if (accuracy === null) return 'none';
  if (count < MIN_SAMPLE) return 'few';
  if (accuracy < 0.6) return 'weak';
  if (accuracy < 0.85) return 'ok';
  return 'good';
}

/** Môn của một bài làm: theo chủ đề của câu đầu tiên (bài cũ không có câu → Toán) */
export function attemptSubject(at: Attempt): Subject {
  const r = at.results?.[0];
  if (!r) return 'toan';
  return subjectOfTopic(QUESTION_MAP[r.questionId]?.topicId ?? r.topicId);
}

const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]));
const EXAM_BY_ID = new Map(EXAMS.map((e) => [e.id, e]));

/** Chặng học của một bài làm môn Toán (hk1 / hk2 / vao6) */
export function attemptTrack(at: Attempt): MathTrack {
  const r = at.results?.[0];
  if (r) {
    const tid = QUESTION_MAP[r.questionId]?.topicId ?? r.topicId;
    const t = TOPIC_BY_ID.get(tid);
    if (t) return topicTrack(t);
  }
  const ex = EXAM_BY_ID.get(at.refId.replace(/^fix-/, ''));
  if (ex?.track) return ex.track;
  if (at.refId === 'random-hk2') return 'hk2';
  if (at.refId === 'random-vao6') return 'vao6';
  return 'hk1';
}

/** Thống kê của một môn (và theo chặng học nếu là Toán): chỉ xét các bài làm và chủ đề của môn/chặng đó */
export function computeStats(allAttempts: Attempt[], subject: Subject = 'toan', track?: MathTrack): Stats {
  const attempts = allAttempts.filter(
    (a) => attemptSubject(a) === subject && (!track || subject !== 'toan' || attemptTrack(a) === track),
  );
  const chronological = [...attempts].sort((a, b) => a.createdAt - b.createdAt);

  const latestByQuestion = new Map<string, boolean>();
  const topicHistory: Record<string, boolean[]> = {};
  const topicAttemptCount: Record<string, number> = {};
  const examSummary: Stats['examSummary'] = {};
  const topicRounds: Stats['topicRounds'] = {};
  const addScore = (map: Stats['examSummary'], key: string, score: number) => {
    const cur = (map[key] ??= { best: score, worst: score, last: score, count: 0 });
    cur.count += 1;
    cur.best = Math.max(cur.best, score);
    cur.worst = Math.min(cur.worst, score);
    cur.last = score;
  };
  const examScores: number[] = [];

  for (const at of chronological) {
    const touched = new Set<string>();
    for (const r of at.results ?? []) {
      latestByQuestion.set(r.questionId, r.correct);
      // Xếp theo chủ đề HIỆN TẠI của câu (bài cũ làm khi chưa tách dạng lời văn vẫn được tính vào dạng mới),
      // đồng thời cộng dồn vào chủ đề cha ("Lời văn – tổng hợp")
      const topicId = QUESTION_MAP[r.questionId]?.topicId ?? r.topicId;
      const parent = PARENT[topicId];
      for (const t of parent && parent !== topicId ? [topicId, parent] : [topicId]) {
        (topicHistory[t] ??= []).push(r.correct);
        touched.add(t);
      }
    }
    for (const t of touched) {
      topicAttemptCount[t] = (topicAttemptCount[t] ?? 0) + 1;
    }
    if (at.mode === 'exam') {
      examScores.push(at.score10);
      addScore(examSummary, at.refId, at.score10);
    }
    if (at.mode === 'topic') addScore(topicRounds, at.refId, at.score10);
  }

  const topicStats: TopicStat[] = topicsOf(subject, track).map((t) => {
    const recent = (topicHistory[t.id] ?? []).slice(-RECENT_WINDOW);
    const correct = recent.filter(Boolean).length;
    const accuracy = recent.length ? correct / recent.length : null;
    return {
      topicId: t.id,
      attemptCount: topicAttemptCount[t.id] ?? 0,
      correct,
      total: recent.length,
      accuracy,
      level: levelOf(accuracy, recent.length),
    };
  });

  // Chủ đề cha chỉ là tổng hợp → gợi ý ôn thẳng vào dạng con còn yếu
  const weakTopics = topicStats
    .filter((s) => s.total >= MIN_SAMPLE && s.accuracy !== null && s.accuracy < 0.85 && !HAS_CHILDREN.has(s.topicId))
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0));

  const needReviewIds = [...latestByQuestion.entries()].filter(([, ok]) => !ok).map(([id]) => id);

  // Lỗi hay mắc: xét các câu sai (có trả lời) gần nhất
  const wrong = chronological
    .flatMap((at) => (at.results ?? []).filter((r) => !r.correct && String(r.userAnswer ?? '').trim() !== ''))
    .slice(-MISTAKE_WINDOW);
  const byMistake = new Map<MistakeId, { count: number; ids: Set<string> }>();
  let unclassifiedWrong = 0;
  for (const r of wrong) {
    const q = QUESTION_MAP[r.questionId];
    const m = q ? detectMistake(q, r.userAnswer) : null;
    if (!m) {
      unclassifiedWrong += 1;
      continue;
    }
    const cur = byMistake.get(m) ?? { count: 0, ids: new Set<string>() };
    cur.count += 1;
    cur.ids.add(r.questionId);
    byMistake.set(m, cur);
  }
  const mistakes = [...byMistake.entries()]
    .map(([id, v]) => ({ id, count: v.count, questionIds: [...v.ids] }))
    .sort((a, b) => b.count - a.count);

  return {
    totalAttempts: attempts.length,
    examAttempts: examScores.length,
    practiceAttempts: attempts.length - examScores.length,
    avgExamScore: examScores.length ? Math.round((examScores.reduce((s, x) => s + x, 0) / examScores.length) * 10) / 10 : null,
    bestExamScore: examScores.length ? Math.max(...examScores) : null,
    topicStats,
    weakTopics,
    needReviewIds,
    mistakes,
    recentWrong: wrong.length,
    unclassifiedWrong,
    examSummary,
    topicRounds,
  };
}
