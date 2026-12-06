import { QUESTIONS, TOPICS } from '../mockData';
import type { Question, Topic } from '../types';

/** Câu Toán có lời văn (chủ đề con của 'loi-van') → có nút 💡 Gợi ý khi làm bài */
export function hasHint(q: Question): boolean {
  return TOPICS.find((t) => t.id === q.topicId)?.parent === 'loi-van';
}

/** Các số "đặc trưng" trong đề (bỏ số 1 chữ số như 2, 3 – quá phổ biến) */
function keyNumbers(text: string): Set<string> {
  const out = new Set<string>();
  for (const m of text.match(/\d[\d ]*(?:,\d+)?/g) ?? []) {
    const n = m.replace(/\s/g, '');
    if (n.length >= 2) out.add(n);
  }
  return out;
}

/** Đề + đáp án của câu (để biết bài mẫu có lộ đáp số câu đang làm không) */
function withAnswer(q: Question): string {
  if (q.type === 'input') return `${q.prompt} ${q.answers.join(' ')}`;
  if (q.type === 'mc') return `${q.prompt} ${q.options[q.answer]}`;
  return q.prompt;
}

/**
 * Bài mẫu `b` coi là TRÙNG với câu `a` khi cùng mã, hoặc đề + lời giải của `b` chứa từ 2 số đặc trưng
 * của đề + đáp án câu `a` (vd lv32/lv33 cùng số liệu, chỉ khác câu hỏi; lv35 tính ra đúng đáp số của lv32).
 */
function sameProblem(a: Question, b: Question): boolean {
  if (a.id === b.id) return true;
  const na = keyNumbers(withAnswer(a));
  let shared = 0;
  for (const n of keyNumbers(`${b.prompt} ${b.explanation}`)) if (na.has(n)) shared += 1;
  return shared >= 2;
}

/** Thứ tự cố định theo mã câu (mỗi câu luôn ra cùng bài mẫu đầu tiên) */
function seed(id: string): number {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/**
 * Bài mẫu cho câu đang làm: cùng dạng, KHÔNG trùng câu đang làm và không trùng số liệu với
 * bất kì câu nào trong lượt (để bài mẫu không lộ đáp án câu sau). Ưu tiên câu điền số (có lời giải đủ bước).
 */
export function hintExamples(q: Question, session: Question[]): Question[] {
  const pool = QUESTIONS.filter((x) => x.topicId === q.topicId && !sameProblem(q, x));
  const strict = pool.filter((x) => !session.some((s) => sameProblem(s, x)));
  const list = strict.length ? strict : pool;
  const s = seed(q.id);
  const order = (x: Question) => (x.type === 'input' ? 0 : 1) * 1e10 + ((seed(x.id) ^ s) >>> 0);
  return [...list].sort((a, b) => order(a) - order(b));
}

export function hintTopic(q: Question): Topic | undefined {
  return TOPICS.find((t) => t.id === q.topicId);
}
