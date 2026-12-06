/**
 * Đề mô phỏng cuối kì I – Toán: 21 câu theo cấu trúc đề Đại Kim, lấy từ ngân hàng sinh tự động (src/mockPool.ts),
 * KHÔNG dùng câu nào của đề Đại Kim. Mỗi lần bấm là một đề mới có mã riêng `mock-ck1-<thời điểm>`;
 * làm xong đề hiện thành thẻ trong danh sách (làm lại cả đề, làm câu sai, xem câu sai) như đề Đại Kim.
 *
 * Quy tắc chọn câu (ưu tiên theo câu sai ở 10 đề Đại Kim):
 *  1. Giữ đúng 21 ô của MOCK_BLUEPRINT (thứ tự & điểm như đề thật).
 *  2. Ô có nhiều chủ đề (3 câu hình học trắc nghiệm, đổi đơn vị, điền dấu, lời văn, hình học tự luận) chọn chủ đề theo trọng số
 *     1 + 2 × số câu ĐÃ TỪNG sai + 3 × số câu CÒN sai của chủ đề đó trong đề Đại Kim → dạng bé hay sai ra nhiều hơn;
 *     một dạng không lặp trong cùng đề, một chủ đề tối đa 2 câu ở các ô linh hoạt cùng nhóm.
 *  3. Trong một dạng: ưu tiên câu CHƯA gặp ở đề mô phỏng nào; hết thì lấy câu không còn sai; còn lại mới lặp.
 */
import { QUESTION_MAP } from '../mockData';
import { FLEX_TOPICS, FORM_TOPIC, MOCK_BLUEPRINT, POOL_GROUPS } from '../mockPool';
import { SUBJECTS } from '../subjects';
import type { Attempt, Exam, Question, QuizSession, TopicId } from '../types';
import { DAI_KIM_QUESTION_IDS, FIX_PREFIX, shuffle } from './session';

export const MOCK_PREFIX = 'mock-ck1-';
/** Đề mô phỏng kiểu cũ (8 + 4 câu, mọi lượt chung một mã) – chỉ còn trong lịch sử */
export const LEGACY_MOCK_ID = 'mock-ck1';
export const isMockRef = (id: string) => id.startsWith(MOCK_PREFIX);
const isAnyMock = (ref: string) => {
  const r = ref.replace(FIX_PREFIX, '');
  return r === LEGACY_MOCK_ID || isMockRef(r);
};
const isDaiKimToanRef = (ref: string) => /^(fix-)?dai-kim-\d+$/.test(ref);

export interface TopicWeight {
  topicId: TopicId;
  /** Số câu Đại Kim của chủ đề từng làm sai */
  ever: number;
  /** Số câu Đại Kim của chủ đề lần làm gần nhất còn sai */
  still: number;
  weight: number;
}

export function daiKimWeights(attempts: Attempt[], needReviewIds: string[]): Map<TopicId, TopicWeight> {
  const ever = new Map<TopicId, Set<string>>();
  for (const at of attempts) {
    if (!isDaiKimToanRef(at.refId)) continue;
    for (const r of at.results ?? []) {
      const q = QUESTION_MAP[r.questionId];
      if (r.correct || !q || !DAI_KIM_QUESTION_IDS.has(q.id)) continue;
      if (!ever.has(q.topicId)) ever.set(q.topicId, new Set());
      ever.get(q.topicId)!.add(q.id);
    }
  }
  const still = new Map<TopicId, number>();
  for (const id of needReviewIds) {
    const q = QUESTION_MAP[id];
    if (q && DAI_KIM_QUESTION_IDS.has(id)) still.set(q.topicId, (still.get(q.topicId) ?? 0) + 1);
  }
  const out = new Map<TopicId, TopicWeight>();
  for (const t of new Set([...ever.keys(), ...still.keys()])) {
    const e = ever.get(t)?.size ?? 0;
    const s = still.get(t) ?? 0;
    out.set(t, { topicId: t, ever: e, still: s, weight: 1 + 2 * e + 3 * s });
  }
  return out;
}

/** Chủ đề được ưu tiên trong đề mô phỏng (chỉ chủ đề ở ô linh hoạt; sai nhiều nhất ở đề Đại Kim trước) */
export function mockPriority(attempts: Attempt[], needReviewIds: string[]): TopicWeight[] {
  return [...daiKimWeights(attempts, needReviewIds).values()].filter((w) => FLEX_TOPICS.has(w.topicId)).sort((a, b) => b.weight - a.weight);
}

function weightedPick<T>(items: T[], weight: (x: T) => number): T {
  const total = items.reduce((s, x) => s + weight(x), 0);
  let k = Math.random() * total;
  for (const x of items) {
    k -= weight(x);
    if (k <= 0) return x;
  }
  return items[items.length - 1];
}

/** Các đề mô phỏng đã làm (mới nhất trước) – dựng lại từ bài làm: thứ tự câu = lần làm đầu tiên */
export function mockExams(attempts: Attempt[]): Exam[] {
  const first = new Map<string, Attempt>();
  for (const at of attempts) {
    if (at.mode !== 'exam' || !isMockRef(at.refId)) continue;
    const cur = first.get(at.refId);
    if (!cur || at.createdAt < cur.createdAt) first.set(at.refId, at);
  }
  return [...first.values()]
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((at) => {
      const d = new Date(at.createdAt);
      return {
        id: at.refId,
        title: at.title,
        source: `Mô phỏng · ${d.getDate()}/${d.getMonth() + 1}`,
        durationMin: SUBJECTS.toan.examMin,
        questionIds: (at.results ?? []).map((r) => r.questionId).filter((id) => QUESTION_MAP[id]),
      };
    });
}

export function buildMockSession(attempts: Attempt[], needReviewIds: string[]): QuizSession {
  const weights = daiKimWeights(attempts, needReviewIds);
  const seen = new Set(attempts.filter((a) => isAnyMock(a.refId)).flatMap((a) => (a.results ?? []).map((r) => r.questionId)));
  const wrongNow = new Set(needReviewIds);
  const questions: Question[] = [];
  const usedForms = new Set<string>();
  const topicCount = new Map<string, number>();
  for (const slot of MOCK_BLUEPRINT) {
    const topics = new Set(slot.forms.map((f) => FORM_TOPIC[f]));
    const key = (t: TopicId) => `${slot.label}|${t}`;
    const open = slot.forms.filter((f) => !usedForms.has(f) && (topicCount.get(key(FORM_TOPIC[f])) ?? 0) < 2);
    const forms = open.length ? open : slot.forms;
    const perTopic = (t: TopicId) => forms.filter((f) => FORM_TOPIC[f] === t).length;
    const form = weightedPick(forms, (f) => (topics.size > 1 ? (weights.get(FORM_TOPIC[f])?.weight ?? 1) : 1) / perTopic(FORM_TOPIC[f]));
    const groups = POOL_GROUPS[form];
    const fresh = groups.filter((g) => g.every((q) => !seen.has(q.id)));
    const notWrong = groups.filter((g) => g.every((q) => !wrongNow.has(q.id)));
    const pool = fresh.length ? fresh : notWrong.length ? notWrong : groups;
    usedForms.add(form);
    topicCount.set(key(FORM_TOPIC[form]), (topicCount.get(key(FORM_TOPIC[form])) ?? 0) + 1);
    questions.push(...shuffle(pool)[0]);
  }
  return {
    mode: 'exam',
    refId: MOCK_PREFIX + Date.now().toString(36),
    title: `Đề mô phỏng số ${mockExams(attempts).length + 1}`,
    questions,
    timeLimitSec: SUBJECTS.toan.examMin * 60,
  };
}
