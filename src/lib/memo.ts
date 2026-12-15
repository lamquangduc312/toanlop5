/**
 * Học thuộc đề cương Khoa học: phiên điền từ khoá / tự nhớ theo chủ đề hoặc theo thẻ, và mức thuộc của từng thẻ.
 */
import { QUESTION_MAP, TOPICS } from '../mockData';
import { CARDS, CLOZE_IDS, cardsOf, flashId, type MemoCard } from '../kh/deCuong';
import type { Attempt, QuizSession, Subject } from '../types';
import { shuffle } from './session';

export type MemoStep = 'k' | 'f';
export const MEMO_STEPS: { id: MemoStep; emoji: string; name: string }[] = [
  { id: 'k', emoji: '✏️', name: 'Điền từ khoá' },
  { id: 'f', emoji: '🧠', name: 'Tự nhớ' },
];

/** Mã lượt: dc:<chủ đề | thẻ | due>:<bước> */
export const memoRefId = (scope: string, step: MemoStep | 'mix') => `dc:${scope}:${step}`;
export function parseMemoRef(refId: string): { scope: string; step: MemoStep | 'mix' } | null {
  const m = refId.match(/^dc:([\w-]+):(k|f|mix)$/);
  return m ? { scope: m[1], step: m[2] as MemoStep | 'mix' } : null;
}

const idsOf = (card: MemoCard, step: MemoStep) => (step === 'k' ? CLOZE_IDS[card.id] ?? [] : [flashId(card.id)]);

/** Phạm vi "câu cô dặn" (thẻ `focus`) của một môn: focus-<môn> */
export const focusScope = (subject: Subject) => `focus-${subject}`;

/** Lượt học thuộc của một chủ đề, một thẻ hoặc các câu cô dặn; điền từ khoá giữ thứ tự (đọc lần lượt), tự nhớ xáo thẻ */
export function buildMemoSession(scope: string, step: MemoStep): QuizSession {
  const card = CARDS.find((c) => c.id === scope);
  const focus = scope.startsWith('focus-') ? cardsOf(scope.slice(6) as Subject).filter((c) => c.focus) : null;
  const cards = card ? [card] : focus ?? CARDS.filter((c) => c.topicId === scope);
  const ids = step === 'f' && !card ? shuffle(cards).flatMap((c) => idsOf(c, step)) : cards.flatMap((c) => idsOf(c, step));
  const where = card
    ? `${TOPICS.find((t) => t.id === card.topicId)?.emoji ?? ''} ${card.label}`
    : focus
      ? '⭐ Câu cô dặn'
      : TOPICS.find((t) => t.id === scope)?.name ?? scope;
  const st = MEMO_STEPS.find((s) => s.id === step)!;
  return {
    mode: 'review',
    refId: memoRefId(scope, step),
    title: `${st.emoji} ${st.name} – ${where}`,
    questions: ids.map((id) => QUESTION_MAP[id]).filter(Boolean),
    timeLimitSec: null,
  };
}

export type CardLevel = 'none' | 'weak' | 'ok' | 'good';

/** Kết quả lần làm gần nhất của từng câu thẻ học thuộc */
function lastResults(attempts: Attempt[]): Map<string, boolean> {
  const last = new Map<string, boolean>();
  for (const a of [...attempts].sort((x, y) => x.createdAt - y.createdAt))
    for (const r of a.results ?? []) if (r.questionId.startsWith('dc-')) last.set(r.questionId, r.correct);
  return last;
}

/**
 * Mức thuộc của thẻ (theo lần làm gần nhất từng câu):
 * good = tự nhớ đúng + mọi từ khoá đúng · weak = còn câu sai · ok = đã học một phần, chưa sai · none = chưa học.
 */
export function cardLevels(attempts: Attempt[]): Record<string, CardLevel> {
  const last = lastResults(attempts);
  const out: Record<string, CardLevel> = {};
  for (const c of CARDS) {
    const ids = [...(CLOZE_IDS[c.id] ?? []), flashId(c.id)];
    const seen = ids.filter((id) => last.has(id));
    if (seen.length === 0) out[c.id] = 'none';
    else if (seen.some((id) => last.get(id) === false)) out[c.id] = 'weak';
    else if (seen.length === ids.length) out[c.id] = 'good';
    else out[c.id] = 'ok';
  }
  return out;
}

/** Phạm vi lượt "Ôn thẻ chưa thuộc": Khoa học giữ mã cũ `due`, môn khác `due-<môn>` */
const dueScope = (subject: Subject) => (subject === 'kh' ? 'due' : `due-${subject}`);
export const dueSubject = (scope: string): Subject => (scope.startsWith('due-') ? (scope.slice(4) as Subject) : 'kh');

/** Ôn thẻ chưa thuộc: mọi câu (điền + tự nhớ) của các thẻ còn sai, xếp theo thẻ */
export function buildDueSession(levels: Record<string, CardLevel>, subject: Subject): QuizSession {
  const cards = cardsOf(subject).filter((c) => levels[c.id] === 'weak');
  return {
    mode: 'review',
    refId: memoRefId(dueScope(subject), 'mix'),
    title: '🔁 Ôn thẻ chưa thuộc',
    questions: cards.flatMap((c) => [...idsOf(c, 'k'), ...idsOf(c, 'f')]).map((id) => QUESTION_MAP[id]).filter(Boolean),
    timeLimitSec: null,
  };
}
