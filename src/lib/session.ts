import { EXAM_DURATION_MIN, EXAMS, FOCUS_QUESTION_IDS, QUESTION_MAP, QUESTIONS, rootTopic, TOPICS, topicFamily } from '../mockData';
import type { Attempt, Question, QuizSession, TopicId } from '../types';
import { dayKey } from './stars';

const TOPIC_PRACTICE_SIZE = 10;
/** Toán có lời văn bài dài → lượt ngắn 3 câu, khuyến khích làm nhiều lượt trong ngày */
const SHORT_PRACTICE_SIZE = 3;
export const SHORT_ROUND_DAILY_GOAL = 5;
const REVIEW_SIZE = 15;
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

/** Lời văn (chủ đề 8 – 15): lượt ngắn */
export function isShortRoundTopic(topicId: TopicId): boolean {
  return rootTopic(topicId) === 'loi-van';
}

export function practiceSize(topicId: TopicId): number {
  return isShortRoundTopic(topicId) ? SHORT_PRACTICE_SIZE : TOPIC_PRACTICE_SIZE;
}

/** Số lượt ngắn (Lời văn) đã làm trong ngày */
export function shortRoundsToday(attempts: Attempt[], now = Date.now()): number {
  const today = dayKey(now);
  return attempts.filter((a) => a.mode === 'topic' && isShortRoundTopic(a.refId as TopicId) && dayKey(a.createdAt) === today).length;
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

/** Chủ đề gốc của đề ngẫu nhiên: bỏ chủ đề HK2 (đề ngẫu nhiên là đề HK1) */
export const RANDOM_EXAM_TOPICS = TOPICS.filter((t) => !t.parent && t.term !== 'HK2');
export const RANDOM_EXAM_SIZE = RANDOM_EXAM_TOPICS.length * RANDOM_EXAM_PER_TOPIC;

/** Đề ngẫu nhiên: mỗi chủ đề gốc 2 câu (các dạng lời văn / hình học tính chung là 1 chủ đề), xếp theo thứ tự chủ đề như đề thật */
export function buildRandomExamSession(): QuizSession {
  const questions = RANDOM_EXAM_TOPICS.flatMap((t) => {
    const all = questionsOfTopic(t.id);
    const focus = shuffle(all.filter((q) => focusSet.has(q.id))).slice(0, FOCUS_PER_RANDOM_EXAM);
    const others = shuffle(all.filter((q) => !focusSet.has(q.id)));
    return [...others.slice(0, RANDOM_EXAM_PER_TOPIC - focus.length), ...focus];
  });
  return {
    mode: 'exam',
    refId: 'random',
    title: 'Đề ngẫu nhiên tổng hợp',
    questions,
    timeLimitSec: EXAM_DURATION_MIN * 60,
  };
}

export function buildReviewSession(needReviewIds: string[]): QuizSession {
  const questions = shuffle(needReviewIds.map((id) => QUESTION_MAP[id]).filter(Boolean)).slice(0, REVIEW_SIZE);
  return {
    mode: 'review',
    refId: 'review-wrong',
    title: 'Ôn lại các câu còn sai',
    questions,
    timeLimitSec: null,
  };
}
