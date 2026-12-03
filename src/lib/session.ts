import { EXAM_DURATION_MIN, EXAMS, FOCUS_QUESTION_IDS, QUESTION_MAP, QUESTIONS, TOPICS, topicFamily } from '../mockData';
import type { Question, QuizSession, TopicId } from '../types';

const TOPIC_PRACTICE_SIZE = 10;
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

/** Luyện chủ đề: ưu tiên các câu lần trước làm sai, phần còn lại chọn ngẫu nhiên */
export function buildTopicSession(topicId: TopicId, needReviewIds: string[]): QuizSession {
  const all = questionsOfTopic(topicId);
  const reviewSet = new Set(needReviewIds);
  const wrongFirst = shuffle(all.filter((q) => reviewSet.has(q.id)));
  // Sau câu sai là vài câu dạng cần luyện nhiều, rồi mới đến các câu còn lại
  const focus = shuffle(all.filter((q) => !reviewSet.has(q.id) && focusSet.has(q.id))).slice(0, FOCUS_PER_PRACTICE);
  const picked = new Set([...wrongFirst, ...focus].map((q) => q.id));
  const others = shuffle(all.filter((q) => !picked.has(q.id)));
  const topic = TOPICS.find((t) => t.id === topicId);
  return {
    mode: 'topic',
    refId: topicId,
    title: `Luyện chủ đề: ${topic?.name ?? topicId}`,
    questions: [
      ...wrongFirst,
      ...shuffle([...focus, ...others.slice(0, Math.max(0, TOPIC_PRACTICE_SIZE - wrongFirst.length - focus.length))]),
    ].slice(0, TOPIC_PRACTICE_SIZE),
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
