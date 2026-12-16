import { rootTopic } from '../mockData';
import type { Attempt, Question, QuestionResult, QuizSession, TopicId, TopicScore } from '../types';

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function questionPoints(q: Question): number {
  if (q.points != null) return q.points;
  if (rootTopic(q.topicId) === 'loi-van') return 2;
  return q.type === 'mc' ? 0.5 : 1;
}

/**
 * Đọc số theo cách viết Việt Nam:
 *  - "0,75" / "1 130" / "16 850 000" / "1.234.567"
 *  - chấp nhận cả "0.75" (bé gõ nhầm dấu chấm làm dấu thập phân)
 */
export function parseVnNumber(raw: string): number | null {
  let s = raw.trim().replace(/\s+/g, '');
  if (!s) return null;
  if (s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if ((s.match(/\./g) ?? []).length > 1) {
    s = s.replace(/\./g, '');
  }
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  return Number(s);
}

/**
 * Chuẩn hoá chữ để so sánh: NFC (bàn phím Telex/VNI có thể sinh dấu tổ hợp khác nhau),
 * không phân biệt hoa/thường, gộp khoảng trắng, bỏ dấu câu cuối, thống nhất ngoặc kép.
 * GIỮ NGUYÊN dấu tiếng Việt vì sai dấu là sai chính tả.
 */
export function normalizeText(s: string): string {
  return s
    .normalize('NFC')
    .trim()
    .toLowerCase()
    .replace(/[“”"]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s*([/;:,])\s*/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/[.!?…]+$/, '');
}

export function answersEqual(expected: string, given: string): boolean {
  const a = parseVnNumber(expected);
  const b = parseVnNumber(given);
  if (a !== null && b !== null) return Math.abs(a - b) < 1e-9;
  return normalizeText(expected) === normalizeText(given);
}

/** Ngăn cách các phần tử trong đáp án của câu sắp xếp / nối cột (ký tự không gõ được) */
export const SEP = '\u0001';

export const splitValue = (value: string) => value.split(SEP);

/** Bé đã trả lời xong câu này chưa (sắp xếp: chọn đủ thẻ; nối cột: nối đủ dòng) */
export function isAnswered(q: Question, value: string | undefined): boolean {
  if (!value || value.trim() === '') return false;
  if (q.type === 'order') return splitValue(value).length === q.items.length;
  if (q.type === 'match') return splitValue(value).length === q.pairs.length && splitValue(value).every((v) => v !== '');
  return true;
}

export function isCorrect(q: Question, value: string | undefined): boolean {
  if (!isAnswered(q, value)) return false;
  const v = value as string;
  switch (q.type) {
    case 'mc':
      return Number(v) === q.answer;
    case 'input':
      return q.answers.some((ans) => answersEqual(ans, v));
    case 'order':
      return splitValue(v).every((item, i) => item === q.items[i]);
    case 'match':
      return splitValue(v).every((right, i) => right === q.pairs[i][1]);
    case 'self':
      return v === 'yes';
  }
}

export function correctAnswerText(q: Question): string {
  switch (q.type) {
    case 'mc':
      return `${OPTION_LETTERS[q.answer]}. ${q.options[q.answer]}`;
    case 'input':
      return q.unit ? `${q.answers[0]} ${q.unit}` : q.answers[0];
    case 'order':
      // Tiếng Anh: thẻ là từ của một câu → nối bằng dấu cách
      return q.items.join(q.topicId.startsWith('ta-') ? ' ' : ' → ');
    case 'match':
      return q.pairs.map(([l, r]) => `${l} – ${r}`).join('; ');
    case 'self':
      return 'Xem đáp án mẫu';
  }
}

export function userAnswerText(q: Question, value: string | undefined): string {
  if (!isAnswered(q, value)) return value?.trim() ? '(chưa làm xong)' : '(bỏ trống)';
  const v = value as string;
  switch (q.type) {
    case 'mc': {
      const idx = Number(v);
      return `${OPTION_LETTERS[idx]}. ${q.options[idx]}`;
    }
    case 'input':
      return q.unit ? `${v} ${q.unit}` : v;
    case 'order':
      return splitValue(v).join(q.topicId.startsWith('ta-') ? ' ' : ' → ');
    case 'match':
      return splitValue(v)
        .map((r, i) => `${q.pairs[i][0]} – ${r}`)
        .join('; ');
    case 'self':
      return v === 'yes' ? 'Em tự đánh giá: đúng' : 'Em tự đánh giá: chưa đúng';
  }
}

/** Xáo trộn cố định theo mã câu – để thứ tự không đổi khi giao diện vẽ lại */
export function seededShuffle<T>(list: readonly T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rand = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Tránh trường hợp xáo xong vẫn trùng thứ tự đúng
  if (a.length > 1 && a.every((x, i) => x === list[i])) a.push(a.shift() as T);
  return a;
}

export function buildAttempt(
  session: QuizSession,
  answers: Record<string, string>,
  durationSec: number,
  timedOut = false,
): Attempt {
  const results: QuestionResult[] = session.questions.map((q) => {
    const userAnswer = answers[q.id] ?? '';
    const correct = isCorrect(q, userAnswer);
    const points = questionPoints(q);
    return { questionId: q.id, topicId: q.topicId, userAnswer, correct, points, earned: correct ? points : 0 };
  });

  const perTopic: Partial<Record<TopicId, TopicScore>> = {};
  for (const r of results) {
    const t = (perTopic[r.topicId] ??= { correct: 0, total: 0 });
    t.total += 1;
    if (r.correct) t.correct += 1;
  }

  const earned = results.reduce((s, r) => s + r.earned, 0);
  const maxPoints = results.reduce((s, r) => s + r.points, 0);

  return {
    // App gắn mã bé + biệt danh khi lưu
    studentId: '',
    studentName: '',
    mode: session.mode,
    refId: session.refId,
    title: session.title,
    // Quy về thang điểm 10, làm tròn 1 chữ số thập phân
    score10: maxPoints > 0 ? Math.round((earned / maxPoints) * 100) / 10 : 0,
    earned,
    maxPoints,
    correctCount: results.filter((r) => r.correct).length,
    total: results.length,
    durationSec,
    timeLimitSec: session.timeLimitSec,
    timedOut,
    perTopic,
    wrongQuestionIds: results.filter((r) => !r.correct).map((r) => r.questionId),
    results,
    createdAt: Date.now(),
  };
}

export function formatScore(n: number): string {
  return n.toLocaleString('vi-VN', { maximumFractionDigits: 2 });
}

export function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
