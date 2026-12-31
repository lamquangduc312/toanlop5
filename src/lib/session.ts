import { groupQuestionIds, PHONICS_GROUPS } from '../ta/phonics';
import { SUBJECTS } from '../subjects';
import { examSubject, EXAMS, FOCUS_QUESTION_IDS, QUESTION_MAP, QUESTIONS, rootTopic, TOPICS, topicFamily, topicsOf } from '../mockData';
import { isPoolQuestion } from '../mockPool';
import { isMemoQuestion } from '../kh/deCuong';
import type { Attempt, Exam, MathTrack, Question, QuizSession, Subject, TopicId } from '../types';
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
  // Câu thẻ học thuộc Khoa học (dc-…) thuộc tab Học thuộc, không tính vào chủ đề
  return QUESTIONS.filter((q) => family.has(q.topicId) && !isMemoQuestion(q.id));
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
  // Câu sinh tự động của đề mô phỏng không vào lượt luyện chủ đề (tránh tràn câu đặt tính)
  // Câu của thẻ học thuộc Khoa học chỉ dùng ở tab Học thuộc
  const all = questionsOfTopic(topicId).filter((q) => !isPoolQuestion(q.id) && !isMemoQuestion(q.id));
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

/** Lượt làm cả đề (có giờ) từ một đề cố định – đề trong EXAMS hoặc đề mô phỏng đã làm (lib/mock.ts) */
export function examSession(exam: Exam): QuizSession {
  return {
    mode: 'exam',
    refId: exam.id,
    title: exam.title,
    questions: exam.questionIds.map((id) => QUESTION_MAP[id]).filter(Boolean),
    timeLimitSec: exam.durationMin * 60,
  };
}

export function buildExamSession(examId: string): QuizSession {
  const exam = EXAMS.find((e) => e.id === examId);
  if (!exam) throw new Error(`Không có đề ${examId}`);
  return examSession(exam);
}

/** Chủ đề gốc của đề ngẫu nhiên (chủ đề con tính chung vào chủ đề cha); chủ đề chỉ có câu tự luận bị bỏ qua */
export function randomExamTopics(subject: Subject, track?: MathTrack) {
  return topicsOf(subject, track).filter((t) => !t.parent && questionsOfTopic(t.id).some((q) => q.type !== 'self'));
}
export function randomExamSize(subject: Subject, track?: MathTrack): number {
  return randomExamTopics(subject, track).length * RANDOM_EXAM_PER_TOPIC;
}
export const RANDOM_EXAM_PER_TOPIC_COUNT = RANDOM_EXAM_PER_TOPIC;

/** Đề ngẫu nhiên: mỗi chủ đề gốc 2 câu (các dạng lời văn / hình học tính chung là 1 chủ đề), xếp theo thứ tự chủ đề như đề thật */
export function buildRandomExamSession(subject: Subject = 'toan', track?: MathTrack): QuizSession {
  const questions = randomExamTopics(subject, track).flatMap((t) => {
    // Đề có giờ không chấm được câu tự luận
    const all = questionsOfTopic(t.id).filter((q) => q.type !== 'self' && !isPoolQuestion(q.id) && !isMemoQuestion(q.id));
    const focus = shuffle(all.filter((q) => focusSet.has(q.id))).slice(0, FOCUS_PER_RANDOM_EXAM);
    const others = shuffle(all.filter((q) => !focusSet.has(q.id)));
    return [...others.slice(0, RANDOM_EXAM_PER_TOPIC - focus.length), ...focus];
  });
  const trackLabel = track === 'hk2' ? ' (HK2)' : track === 'vao6' ? ' (ĐGNL vào 6)' : '';
  return {
    mode: 'exam',
    refId: subject === 'toan' ? (track && track !== 'hk1' ? `random-${track}` : 'random') : `random-${subject}`,
    title: subject === 'toan' ? `Đề ngẫu nhiên tổng hợp${trackLabel}` : `Đề ngẫu nhiên ${SUBJECTS[subject].name}`,
    questions,
    timeLimitSec: (subject === 'toan' && track === 'vao6' ? 45 : SUBJECTS[subject].examMin) * 60,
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

// ---------- Luyện theo nhóm quy tắc của tab Đánh vần (Tiếng Anh) ----------
export const PHONICS_PREFIX = 'pa:';

/** Câu của nhóm quy tắc: câu còn sai trước, tối đa một lượt ôn */
export function buildPhonicsSession(groupId: string, needReviewIds: string[]): QuizSession {
  const group = PHONICS_GROUPS.find((g) => g.id === groupId) ?? PHONICS_GROUPS[0];
  const wrong = new Set(needReviewIds);
  const ids = shuffle(groupQuestionIds(group.id)).sort((a, b) => Number(wrong.has(b)) - Number(wrong.has(a)));
  return buildReviewSession(ids.slice(0, REVIEW_SIZE), `🔤 Đánh vần – ${group.short}`, PHONICS_PREFIX + group.id);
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
