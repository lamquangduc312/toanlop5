/**
 * Tiến bộ theo tuần (tuần bắt đầu thứ Hai): điểm đề trung bình và tỉ lệ đúng của từng phần trong lộ trình.
 */
import { pathOf, QUESTION_MAP } from '../mockData';
import type { Attempt, MathTrack, Subject, TopicId } from '../types';
import { weekKey } from './stars';
import { attemptTrack } from './stats';


export interface WeekRow {
  key: string;
  /** Ngày thứ Hai đầu tuần, dạng 07/12 */
  label: string;
  examAvg: number | null;
  examCount: number;
  /** Tỉ lệ đúng từng phần (null = tuần đó không làm câu nào của phần) */
  parts: (number | null)[];
  partCounts: number[];
}

function mondayLabel(ts: number): string {
  const d = new Date(ts);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** Các tuần có làm bài gần nhất (tối đa `weeks` tuần), xếp từ cũ đến mới */
export function weeklyProgress(attempts: Attempt[], subject: Subject = 'toan', weeks = 8, track?: MathTrack): WeekRow[] {
  const path = pathOf(subject, track);
  const PART_OF = new Map<TopicId, number>(path.flatMap((part, i) => part.topics.map((t) => [t, i] as const)));
  const map = new Map<string, { label: string; exams: number[]; correct: number[]; total: number[] }>();
  for (const at of attempts) {
    if (track && subject === 'toan' && attemptTrack(at) !== track) continue;
    const key = weekKey(at.createdAt);
    const w = map.get(key) ?? {
      label: mondayLabel(at.createdAt),
      exams: [] as number[],
      correct: Array<number>(path.length).fill(0),
      total: Array<number>(path.length).fill(0),
    };
    if (at.mode === 'exam') w.exams.push(at.score10);
    for (const r of at.results ?? []) {
      const part = PART_OF.get(QUESTION_MAP[r.questionId]?.topicId ?? r.topicId);
      if (part === undefined) continue;
      w.total[part] += 1;
      if (r.correct) w.correct[part] += 1;
    }
    map.set(key, w);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-weeks)
    .map(([key, w]) => ({
      key,
      label: w.label,
      examAvg: w.exams.length ? Math.round((w.exams.reduce((s, x) => s + x, 0) / w.exams.length) * 10) / 10 : null,
      examCount: w.exams.length,
      parts: w.total.map((t, i) => (t ? w.correct[i] / t : null)),
      partCounts: w.total,
    }));
}
