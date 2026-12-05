import { SUBJECTS } from '../subjects';
import { examSubject, EXAMS, FOCUS_QUESTION_IDS, QUESTION_MAP, QUESTIONS, rootTopic, TOPICS, topicFamily, topicsOf } from '../mockData';
import type { Attempt, Question, QuizSession, Subject, TopicId } from '../types';
import { dayKey, isQualifiedRound } from './stars';

/** Lượt ngắn để bé làm nhiều lượt trong ngày: 5 câu; toán có lời văn bài dài: 3 câu */
const TOPIC_PRACTICE_SIZE = 5;
const SHORT_PRACTICE_SIZE = 3;
const REVIEW_SIZE = 5;
const RANDOM_EXAM_PER_TOPIC = 2;
/** Số câu "dạng cần luyện nhiều" chắc chắn có trong mỗi lượt luyện chủ đề / đề ngẫu nhiên */
const FOCUS_PER_PRACTICE = 3;
const FOCUS_PER_RANDOM_EXAM = 1;
const focusSet = new Set(FOCUS_QUESTION_IDS);

export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Câu của chủ đề, gồm cả câu của các chủ đề con (vd "Lời văn – tổng hợp" trộn mọi dạng lời văn) */
export function questionsOfTopic(topicId: TopicId): Question[] {
  const family = new Set(topicFamily(topicId));
  return QUESTIONS.filter((q) => family.has(q.topicId));
}

/** Lời văn (chủ đề 8 – 15), viết đoạn văn: lượt ngắn */
export function isShortRoundTopic(topicId: TopicId): boolean {
  return rootTopic(topicId) === 'loi-van' || topicId === 'tv-doan-van';
}

export function practiceSize(topicId: TopicId): number {
  return isShortRoundTopic(topicId) ? SHORT_PRACTICE_SIZE : TOPIC_PRACTICE_SIZE;
}

/** Số lượt luyện (chủ đề / ôn câu sai) được tính trong ngày */
export function roundsToday(attempts: Attempt[], now = Date.now()): number {
  const today = dayKey(now);
  return attempts.filter((a) => isQualifiedRound(a) && dayKey(a.createdAt) === today).length;
}

/** Câu đã gặp trong vài bài gần nhất – xếp xuống cuối để mỗi lượt mới gặp câu khác */
export function recentQuestionIds(attempts: Attempt[], lastN = 5): string[] {
  return [...attempts]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, lastN)
    .flatMap((a) => (a.results ?? []).map((r) => r.questionId));
}

/** Luyện chủ đề: ưu tiên các câu lần trước làm sai, rồi câu chưa gặp gần đây, chọn ngẫu nhiên */
export function buildTopicSession(topicId: TopicId, needReviewIds: string[], recentIds: string[] = []): QuizSession {
  const size = practiceSize(topicId);
  const all = questionsOfTopic(topicId);
  const reviewSet = new Set(needReviewIds);
  const recentSet = new Set(recentIds);
  const wrongFirst = shuffle(all.filter((q) => reviewSet.has(q.id)));
  // Sau câu sai là vài câu dạng cần luyện nhiều (lượt ngắn: 1 câu), rồi mới đến các câu còn lại
  const focusCount = Math.min(FOCUS_PER_PRACTICE, Math.ceil(size / 3));
  const focus = shuffle(all.filter((q) => !reviewSet.has(q.id) && !recentSet.has(q.id) && focusSet.has(q.id))).slice(0, focusCount);
  const picked = new Set([...wrongFirst, ...focus].map((q) => q.id));
  const rest = all.filter((q) => !picked.has(q.id));
  const others = [...shuffle(rest.filter((q) => !recentSet.has(q.id))), ...shuffle(rest.filter((q) => recentSet.has(q.id)))];
  const topic = TOPICS.find((t) => t.id === topicId);
  return {
    mode: 'topic',
    refId: topicId,
    title: `Luyện chủ đề: ${topic?.name ?? topicId}`,
    questions: [
      ...wrongFirst,
      ...shuffle([...focus, ...others.slice(0, Math.max(0, size - wrongFirst.length - focus.length))]),
    ].slice(0, size),
    timeLimitSec: null,
  };
}

export function buildExamSession(examId: string): QuizSession {
  const exam = EXAMS.find((e) => e.id === examId);
  if (!exam) throw new Error(`Không tìm thấy đề ${examId}`);
  return {
    mode: 'exam',
    refId: exam.id,
    title: exam.title,
    questions: exam.questionIds.map((id) => QUESTION_MAP[id]).filter(Boolean),
    timeLimitSec: exam.durationMin * 60,
  };
}

/** Chủ đề gốc của đề ngẫu nhiên (chủ đề con tính chung vào chủ đề cha); chủ đề chỉ có câu tự luận bị bỏ qua */
export function randomExamTopics(subject: Subject) {
  return topicsOf(subject).filter((t) => !t.parent && questionsOfTopic(t.id).some((q) => q.type !== 'self'));
}
export function randomExamSize(subject: Subject): number {
  return randomExamTopics(subject).length * RANDOM_EXAM_PER_TOPIC;
}
export const RANDOM_EXAM_PER_TOPIC_COUNT = RANDOM_EXAM_PER_TOPIC;

/** Đề ngẫu nhiên: mỗi chủ đề gốc 2 câu (các dạng lời văn / hình học tính chung là 1 chủ đề), xếp theo thứ tự chủ đề như đề thật */
export function buildRandomExamSession(subject: Subject = 'toan'): QuizSession {
  const questions = randomExamTopics(subject).flatMap((t) => {
    // Đề có giờ không chấm được câu tự luận
    const all = questionsOfTopic(t.id).filter((q) => q.type !== 'self');
    const focus = shuffle(all.filter((q) => focusSet.has(q.id))).slice(0, FOCUS_PER_RANDOM_EXAM);
    const others = shuffle(all.filter((q) => !focusSet.has(q.id)));
    return [...others.slice(0, RANDOM_EXAM_PER_TOPIC - focus.length), ...focus];
  });
  return {
    mode: 'exam',
    refId: subject === 'toan' ? 'random' : `random-${subject}`,
    title: subject === 'toan' ? 'Đề ngẫu nhiên tổng hợp' : `Đề ngẫu nhiên ${SUBJECTS[subject].name}`,
    questions,
    timeLimitSec: SUBJECTS[subject].examMin * 60,
  };
}

// ---------- Đề mô phỏng cuối kì I – Toán (cấu trúc theo hướng dẫn của Sở GD&ĐT Hà Nội, 2026–2027) ----------
export const MOCK_CK1_ID = 'mock-ck1';
const MOCK_MC_POINTS = 0.5; // 8 câu × 0,5 = 4 điểm
const MOCK_ESSAY_POINTS = 1.5; // 4 bài × 1,5 = 6 điểm

/** Chủ đề Toán trong phạm vi kiểm tra cuối kì I (không tính chủ đề gắn `outOfScope`) */
export function inScopeCk1(topicId: TopicId): boolean {
  const t = TOPICS.find((x) => x.id === topicId);
  return Boolean(t) && (t!.subject ?? 'toan') === 'toan' && !t!.outOfScope;
}

const isTrueFalse = (q: Question) => q.type === 'mc' && q.options.length === 2 && q.options[0] === 'Đúng';
const HINH = ['tam-giac', 'ti-so-dien-tich', 'hinh-thang', 'hinh-tron', 'hinh-ghep'] as TopicId[];
const LOI_VAN = topicFamily('loi-van').filter((t) => t !== 'loi-van');

/**
 * 40 phút: Phần I – 8 câu trắc nghiệm (chọn đáp án, điền khuyết, Đúng/Sai) = 4 điểm;
 * Phần II – 4 bài tự luận (tính, lời văn, hình học, lời văn/diện tích) = 6 điểm. Chỉ lấy câu trong phạm vi thi.
 */
export function buildMockCk1Session(): QuizSession {
  const used = new Set<string>();
  const pick = (topics: TopicId[], ok: (q: Question) => boolean): Question | undefined => {
    const pool = shuffle(QUESTIONS.filter((q) => topics.includes(q.topicId) && inScopeCk1(q.topicId) && !used.has(q.id) && q.type !== 'self' && ok(q)));
    const q = pool[0];
    if (q) used.add(q.id);
    return q;
  };
  const choice = (q: Question) => (q.type === 'mc' && !isTrueFalse(q)) || q.type === 'input';
  const essay = (q: Question) => q.type === 'input';

  const part1 = [
    pick(['doc-viet-stp', 'so-sanh-stp'], choice),
    pick(['lam-tron'], choice),
    pick(['phep-tinh-ps'], choice),
    pick(['phan-so-tp', 'phep-tinh-ps'], choice),
    pick(['dien-tich'], choice),
    pick(['tinh-toan'], (q) => q.type === 'mc' && !isTrueFalse(q)),
    pick(HINH, (q) => q.type === 'mc' && !isTrueFalse(q)),
    // Câu Đúng/Sai: lấy ở mọi chủ đề trong phạm vi
    pick(TOPICS.map((t) => t.id), isTrueFalse),
  ];
  const part2 = [
    pick(['tinh-toan', 'phep-tinh-ps'], essay),
    pick(LOI_VAN, essay),
    pick(HINH, essay),
    pick([...LOI_VAN, 'dien-tich'], essay),
  ];
  const withPoints = (list: (Question | undefined)[], points: number) =>
    list.filter((q): q is Question => Boolean(q)).map((q) => ({ ...q, points }));
  return {
    mode: 'exam',
    refId: MOCK_CK1_ID,
    title: 'Đề mô phỏng cuối kì I – Toán',
    questions: [...withPoints(part1, MOCK_MC_POINTS), ...withPoints(part2, MOCK_ESSAY_POINTS)],
    timeLimitSec: SUBJECTS.toan.examMin * 60,
  };
}

export function buildReviewSession(
  needReviewIds: string[],
  title = 'Ôn lại các câu còn sai',
  refId = 'review-wrong',
  size = REVIEW_SIZE,
): QuizSession {
  // Câu cùng chuyên đề đứng liền nhau để bé làm liền một dạng
  const order = new Map(TOPICS.map((t, i) => [t.id, i]));
  const questions = shuffle(needReviewIds.map((id) => QUESTION_MAP[id]).filter(Boolean))
    .slice(0, size)
    .sort((a, b) => (order.get(a.topicId) ?? 0) - (order.get(b.topicId) ?? 0));
  return {
    mode: 'review',
    refId,
    title,
    questions,
    timeLimitSec: null,
  };
}

// ---------- Chỉ làm lại câu sai (không làm lại cả đề) ----------
export const FIX_PREFIX = 'fix-';
const FIX_TITLE = 'Câu sai – ';

/** Câu của một đề mà lần làm gần nhất (ở bất kì đâu) còn sai – theo thứ tự trong đề */
export function examWrongIds(exam: { questionIds: string[] }, needReviewIds: string[]): string[] {
  const wrong = new Set(needReviewIds);
  return exam.questionIds.filter((id) => wrong.has(id));
}

/** Lượt chỉ gồm các câu sai, xếp theo chuyên đề (giữ thứ tự gốc trong cùng chuyên đề), chấm từng câu, không tính giờ */
export function buildFixSession(title: string, originRefId: string, wrongIds: string[]): QuizSession {
  const order = new Map(TOPICS.map((t, i) => [t.id, i]));
  const ids = [...new Set(wrongIds)]
    .filter((id) => QUESTION_MAP[id])
    .sort((a, b) => (order.get(QUESTION_MAP[a].topicId) ?? 0) - (order.get(QUESTION_MAP[b].topicId) ?? 0));
  return {
    mode: 'review',
    refId: FIX_PREFIX + originRefId.replace(FIX_PREFIX, ''),
    title: FIX_TITLE + title.replace(FIX_TITLE, ''),
    questions: ids.map((id) => QUESTION_MAP[id]),
    timeLimitSec: null,
  };
}

// ---------- Đề luyện cuối kì I – TH Đại Kim (ưu tiên ôn tập) ----------
export const DAI_KIM_REVIEW_ID = 'review-dai-kim';
const DAI_KIM_REVIEW_SIZE = 10;

export function isDaiKimExam(exam: { source: string }): boolean {
  return exam.source.includes('Đại Kim');
}

/** Mọi câu nằm trong các đề Đại Kim (mọi môn – câu sai đã được lọc theo môn từ thống kê) */
export const DAI_KIM_QUESTION_IDS = new Set(EXAMS.filter(isDaiKimExam).flatMap((e) => e.questionIds));

/** Đề Đại Kim của một môn */
export function daiKimExamsOf(subject: Subject) {
  return EXAMS.filter((e) => isDaiKimExam(e) && examSubject(e) === subject);
}

/** Câu trong đề Đại Kim mà lần làm gần nhất còn sai */
export function daiKimWrongIds(needReviewIds: string[]): string[] {
  return needReviewIds.filter((id) => DAI_KIM_QUESTION_IDS.has(id));
}

/** Ôn lại các câu sai trong đề Đại Kim, xếp theo chuyên đề để bé làm liền các câu cùng dạng */
export function buildDaiKimReviewSession(needReviewIds: string[]): QuizSession {
  const order = new Map(TOPICS.map((t, i) => [t.id, i]));
  const ids = shuffle(daiKimWrongIds(needReviewIds))
    .slice(0, DAI_KIM_REVIEW_SIZE)
    .sort((a, b) => (order.get(QUESTION_MAP[a].topicId) ?? 0) - (order.get(QUESTION_MAP[b].topicId) ?? 0));
  return {
    mode: 'review',
    refId: DAI_KIM_REVIEW_ID,
    title: `Ôn câu sai – Đề luyện cuối kì Đại Kim${QUESTION_MAP[ids[0]]?.topicId.startsWith('tv-') ? ' (Tiếng Việt)' : ''}`,
    questions: ids.map((id) => QUESTION_MAP[id]),
    timeLimitSec: null,
  };
}
