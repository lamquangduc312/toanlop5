import type { Attempt } from '../types';
import { computeStats } from './stats';

/**
 * Tính sao từ toàn bộ lịch sử bài làm (luôn tính lại từ đầu → cùng dữ liệu cho cùng kết quả,
 * bài cũ của Hà Ngân cũng được cộng sao). Thưởng cả sự chăm chỉ lẫn kết quả, có trần mỗi ngày để chống "cày".
 */

export const DAILY_CAP = 80;
const STREAK_BONUS: Record<number, number> = { 3: 3, 7: 7, 14: 15, 30: 30 };
/** Mục tiêu số lượt luyện (chủ đề / ôn câu sai) mỗi ngày và sao thưởng khi đạt */
export const DAILY_ROUND_GOAL = 6;
const GOAL_BONUS = 5;
/** Luật làm lại đề (phá kỷ lục, đề sạch lỗi) áp dụng cho bài làm từ thời điểm này – bài cũ giữ nguyên sao */
export const REDO_RULES_FROM = 1797089400000; // 12/12/2026 22:30
const CLEAN_EXAM_BONUS = 3;

/** Lượt luyện được tính (để cộng sao, đếm mục tiêu ngày): ít nhất 3 câu, làm đủ 5 câu (lượt ngắn: làm hết) */
export function isQualifiedRound(at: Attempt): boolean {
  if (at.mode === 'exam') return false;
  const answered = (at.results ?? []).filter((r) => String(r.userAnswer ?? '').trim() !== '').length;
  return at.total >= 3 && answered >= Math.min(5, at.total);
}

export const STAR_RULES: { emoji: string; text: string; stars: string }[] = [
  { emoji: '📚', text: 'Luyện xong 1 lượt chủ đề hoặc ôn câu sai (làm hết 5 câu; Lời văn: 3 câu)', stars: '+1' },
  { emoji: '✅', text: 'Mỗi câu làm đúng (trong lượt luyện và trong đề)', stars: '+1' },
  { emoji: '🎯', text: 'Lượt luyện đúng từ 80% / đúng hết', stars: '+1 / +2' },
  { emoji: '🏁', text: `Đạt mục tiêu ${DAILY_ROUND_GOAL} lượt luyện trong ngày`, stars: `+${GOAL_BONUS}` },
  { emoji: '⏱️', text: 'Làm xong 1 đề 40 phút lần đầu (làm từ một nửa số câu)', stars: '+1' },
  { emoji: '🏅', text: 'Đề đạt từ 7 điểm / 9 điểm / 10 điểm (cùng một đề: chỉ thưởng khi vượt mức cũ)', stars: '+1 / +2 / +3' },
  { emoji: '🔁', text: 'Làm lại đề cũ: mỗi 0,5 điểm vượt kỷ lục (không vượt: chỉ +1, không tính câu đúng)', stars: '+1' },
  { emoji: '🧹', text: 'Sửa đúng hết các câu sai của một đề (mỗi đề một lần)', stars: `+${CLEAN_EXAM_BONUS}` },
  { emoji: '🧠', text: 'Làm đúng một câu trước đây từng sai (mỗi câu một lần)', stars: '+2' },
  { emoji: '☀️', text: 'Bài học đầu tiên trong ngày', stars: '+2' },
  { emoji: '🔥', text: 'Học liên tục 3 / 7 / 14 / 30 ngày', stars: '+3 / +7 / +15 / +30' },
];

export interface Badge {
  id: string;
  emoji: string;
  label: string;
  desc: string;
}

export const BADGES: Badge[] = [
  { id: 'first', emoji: '🌱', label: 'Khởi đầu', desc: 'Hoàn thành bài học đầu tiên' },
  { id: 'streak3', emoji: '🔥', label: 'Chăm chỉ', desc: 'Học 3 ngày liên tiếp' },
  { id: 'streak7', emoji: '🚀', label: 'Bền bỉ', desc: 'Học 7 ngày liên tiếp' },
  { id: 'fixer', emoji: '🧠', label: 'Sửa sai', desc: 'Làm đúng 20 câu từng sai' },
  { id: 'exams5', emoji: '📝', label: 'Chiến binh đề', desc: 'Làm 5 đề khác nhau' },
  { id: 'perfect', emoji: '💯', label: 'Điểm 10', desc: 'Đạt 10 điểm một đề' },
  { id: 'allTopics', emoji: '🎓', label: 'Nhà toán học nhí', desc: 'Đạt "Giỏi lắm" tất cả chủ đề' },
  { id: 'goal', emoji: '🏁', label: 'Về đích', desc: `Đạt mục tiêu ${DAILY_ROUND_GOAL} lượt luyện trong một ngày` },
  { id: 'stars100', emoji: '⭐', label: '100 sao', desc: 'Tích lũy 100 sao' },
  { id: 'stars500', emoji: '🌟', label: '500 sao', desc: 'Tích lũy 500 sao' },
];

export interface StarSummary {
  total: number;
  /** Sao theo tuần: khoá dạng w2026_47 (tuần bắt đầu thứ Hai) */
  weeks: Record<string, number>;
  today: number;
  /** Chuỗi ngày học liên tiếp còn hiệu lực (hôm nay hoặc hôm qua có học) */
  streak: number;
  bestStreak: number;
  badges: string[];
  lastActiveDay: string;
}

export const EMPTY_STARS: StarSummary = { total: 0, weeks: {}, today: 0, streak: 0, bestStreak: 0, badges: [], lastActiveDay: '' };

const pad = (n: number) => String(n).padStart(2, '0');

export function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Tuần ISO 8601 (thứ Hai là ngày đầu tuần), theo giờ máy */
export function weekKey(ts: number): string {
  const d = new Date(ts);
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dow = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dow);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `w${t.getUTCFullYear()}_${pad(week)}`;
}

function prevDay(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d - 1).getTime());
}

const examTier = (score: number) => (score >= 10 ? 3 : score >= 9 ? 2 : score >= 7 ? 1 : 0);

export function computeStars(attempts: Attempt[], now = Date.now()): StarSummary {
  const list = [...attempts].sort((a, b) => a.createdAt - b.createdAt);
  const perDay: Record<string, number> = {};
  const weeks: Record<string, number> = {};
  const wrongOpen = new Set<string>();
  const fixedOnce = new Set<string>();
  const bestTier: Record<string, number> = {};
  const bestScore: Record<string, number> = {};
  /** Câu từng sai trong từng đề (để thưởng "đề sạch lỗi") và các đề đã được thưởng */
  const examWrong: Record<string, Set<string>> = {};
  const cleanedExams = new Set<string>();
  const examsDone = new Set<string>();
  let total = 0;
  let fixedCount = 0;
  let perfect = false;
  let goalReached = false;
  const roundsPerDay: Record<string, number> = {};
  let anyQualified = false;
  let lastDay = '';
  let streak = 0;
  let bestStreak = 0;

  const add = (ts: number, n: number, capped: boolean) => {
    if (n <= 0) return;
    const day = dayKey(ts);
    const got = capped ? Math.max(0, Math.min(n, DAILY_CAP - (perDay[day] ?? 0))) : n;
    if (got <= 0) return;
    if (capped) perDay[day] = (perDay[day] ?? 0) + got;
    const wk = weekKey(ts);
    weeks[wk] = (weeks[wk] ?? 0) + got;
    total += got;
  };

  for (const at of list) {
    const results = at.results ?? [];
    const answered = results.filter((r) => String(r.userAnswer ?? '').trim() !== '').length;
    let earned = 0;
    let qualified = false;

    if (at.mode === 'exam') {
      qualified = at.total > 0 && answered >= at.total / 2;
      // Đề ngẫu nhiên / đề mô phỏng kiểu cũ: mỗi lần là một đề mới. Đề mô phỏng mới có mã riêng từng đề
      // (mock-ck1-…): làm lại chỉ cộng phần tiến bộ như đề thường, nhưng không tính vào số đề đã làm
      const oneOff = at.refId === 'random' || at.refId === 'mock-ck1';
      const fresh = oneOff || at.refId.startsWith('mock-ck1-');
      const key = oneOff ? `${at.refId}-${at.createdAt}` : at.refId;
      for (const r of results) {
        if (!r.correct && String(r.userAnswer ?? '').trim() !== '') (examWrong[key] ??= new Set()).add(r.questionId);
      }
      if (qualified) {
        const best = bestScore[key];
        if (best !== undefined && at.createdAt >= REDO_RULES_FROM) {
          // Làm lại đề cũ: chỉ thưởng phần vượt kỷ lục, không cộng lại câu đúng (chống học thuộc đáp án để cày sao)
          earned += 1 + Math.max(0, Math.floor((at.score10 - best) * 2 + 1e-9));
        } else {
          earned += 1 + at.correctCount;
        }
        bestScore[key] = Math.max(best ?? 0, at.score10);
        const tier = examTier(at.score10);
        earned += Math.max(0, tier - (bestTier[key] ?? 0));
        bestTier[key] = Math.max(bestTier[key] ?? 0, tier);
        if (!fresh) examsDone.add(at.refId);
        if (at.score10 >= 10) perfect = true;
      }
    } else {
      qualified = isQualifiedRound(at);
      if (qualified) {
        earned += 1 + at.correctCount;
        const acc = at.correctCount / at.total;
        if (acc >= 1) earned += 2;
        else if (acc >= 0.8) earned += 1;
        const day = dayKey(at.createdAt);
        roundsPerDay[day] = (roundsPerDay[day] ?? 0) + 1;
        if (roundsPerDay[day] === DAILY_ROUND_GOAL) {
          earned += GOAL_BONUS;
          goalReached = true;
        }
      }
    }

    // Sửa được câu từng sai (chỉ xét câu đã trả lời)
    for (const r of results) {
      if (String(r.userAnswer ?? '').trim() === '') continue;
      if (r.correct) {
        if (wrongOpen.has(r.questionId) && !fixedOnce.has(r.questionId)) {
          earned += 2;
          fixedCount += 1;
          fixedOnce.add(r.questionId);
        }
        wrongOpen.delete(r.questionId);
      } else {
        wrongOpen.add(r.questionId);
      }
    }

    // Đề sạch lỗi: mọi câu từng sai của đề nay đều đã làm đúng
    for (const [key, ids] of Object.entries(examWrong)) {
      if (cleanedExams.has(key) || ![...ids].every((id) => !wrongOpen.has(id))) continue;
      cleanedExams.add(key);
      if (at.createdAt >= REDO_RULES_FROM) earned += CLEAN_EXAM_BONUS;
    }

    if (qualified) {
      anyQualified = true;
      const day = dayKey(at.createdAt);
      if (day !== lastDay) {
        earned += 2; // bài đầu tiên trong ngày
        streak = lastDay && prevDay(day) === lastDay ? streak + 1 : 1;
        bestStreak = Math.max(bestStreak, streak);
        lastDay = day;
        add(at.createdAt, STREAK_BONUS[streak] ?? 0, false);
      }
    }
    add(at.createdAt, earned, true);
  }

  const today = dayKey(now);
  const liveStreak = lastDay === today || lastDay === prevDay(today) ? streak : 0;

  const badges: string[] = [];
  if (anyQualified) badges.push('first');
  if (bestStreak >= 3) badges.push('streak3');
  if (bestStreak >= 7) badges.push('streak7');
  if (fixedCount >= 20) badges.push('fixer');
  if (examsDone.size >= 5) badges.push('exams5');
  if (perfect) badges.push('perfect');
  if (attempts.length && computeStats(attempts).topicStats.every((s) => s.level === 'good')) badges.push('allTopics');
  if (goalReached) badges.push('goal');
  if (total >= 100) badges.push('stars100');
  if (total >= 500) badges.push('stars500');

  return { total, weeks, today: perDay[today] ?? 0, streak: liveStreak, bestStreak, badges, lastActiveDay: lastDay };
}
