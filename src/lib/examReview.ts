import { QUESTION_MAP } from '../mockData';
import type { Attempt, Exam, Question } from '../types';
import { FIX_PREFIX } from './session';

export interface ExamMistake {
  question: Question;
  /** Vị trí câu trong đề (0-based) */
  index: number;
  /** Số lần sai câu này trong đề (kể cả lượt "Làm câu sai" của đề) */
  wrongTimes: number;
  /** Câu trả lời sai gần nhất */
  lastWrongAnswer: string;
  /** Lần làm gần nhất ở bất kì đâu còn sai */
  stillWrong: boolean;
}

/** Mọi câu của đề mà bé TỪNG làm sai (trong đề hoặc lượt làm câu sai của đề), theo thứ tự đề */
export function examMistakes(exam: Exam, attempts: Attempt[], needReviewIds: string[]): ExamMistake[] {
  const refs = new Set([exam.id, FIX_PREFIX + exam.id]);
  const need = new Set(needReviewIds);
  const wrong = new Map<string, { times: number; last: string; at: number }>();
  for (const at of attempts) {
    if (!refs.has(at.refId)) continue;
    for (const r of at.results ?? []) {
      if (r.correct) continue;
      const cur = wrong.get(r.questionId);
      wrong.set(r.questionId, {
        times: (cur?.times ?? 0) + 1,
        last: !cur || at.createdAt >= cur.at ? r.userAnswer : cur.last,
        at: Math.max(cur?.at ?? 0, at.createdAt),
      });
    }
  }
  // Câu còn sai do làm sai ở chỗ khác (luyện chủ đề…) cũng tính
  for (const id of exam.questionIds) if (need.has(id) && !wrong.has(id)) wrong.set(id, { times: 0, last: '', at: 0 });
  return exam.questionIds.flatMap((id, index) => {
    const w = wrong.get(id);
    const question = QUESTION_MAP[id];
    if (!w || !question) return [];
    return [{ question, index, wrongTimes: w.times, lastWrongAnswer: w.last, stillWrong: need.has(id) }];
  });
}
