/**
 * Ôn viết đoạn văn: phiên luyện theo bậc của từng bài mẫu, tiến độ, và "khởi động dàn ý" nhắc giãn dần.
 */
import { QUESTION_MAP } from '../mockData';
import { LEVEL_IDS, LEVELS, SAMPLE_MAP, WARMUP_QUESTIONS } from '../tv/doanVan';
import type { Attempt, QuizSession } from '../types';
import { shuffle } from './session';
import { dayKey } from './stars';

export const WARMUP_ID = 'vd-warmup';
const WARMUP_SIZE = 2;
/** Điểm tối thiểu để tính là "qua bậc" */
export const PASS_SCORE = 8;

export const writingRefId = (sampleId: string, level: number) => `vd:${sampleId}:${level}`;

export function parseWritingRef(refId: string): { sampleId: string; level: number } | null {
  const m = refId.match(/^vd:([\w-]+):(\d)$/);
  return m ? { sampleId: m[1], level: Number(m[2]) } : null;
}

/** Phiên luyện một bậc: bậc 1 giữ thứ tự câu trong bài (đọc lần lượt), bậc 3 xáo để nhớ thật */
export function buildWritingSession(sampleId: string, level: number): QuizSession {
  const s = SAMPLE_MAP[sampleId];
  const ids = LEVEL_IDS[sampleId]?.[level] ?? [];
  const lv = LEVELS.find((l) => l.n === level);
  const ordered = level === 3 ? shuffle(ids) : ids;
  return {
    mode: 'review',
    refId: writingRefId(sampleId, level),
    title: `${lv?.emoji ?? ''} ${lv?.name ?? ''} – ${s?.title ?? sampleId}`,
    questions: ordered.map((id) => QUESTION_MAP[id]).filter(Boolean),
    timeLimitSec: null,
  };
}

/** Điểm cao nhất của từng bậc, theo bài mẫu */
export function writingProgress(attempts: Attempt[]): Record<string, Record<number, number>> {
  const out: Record<string, Record<number, number>> = {};
  for (const a of attempts) {
    const r = parseWritingRef(a.refId);
    if (!r) continue;
    const cur = (out[r.sampleId] ??= {});
    cur[r.level] = Math.max(cur[r.level] ?? 0, a.score10);
  }
  return out;
}

// ---------- Khởi động dàn ý ----------

/** Khoảng cách (ngày) tới lần khởi động sau, theo số lần liên tiếp trả lời đúng hết: 1 → 1 → 2 → 3 → 7 ngày (≈ ngày 1, 2, 4, 7, rồi hằng tuần) */
const GAPS = [1, 1, 2, 3, 7];

const dayNum = (ts: number) => Math.floor(new Date(dayKey(ts)).getTime() / 86400000);

export function warmupDue(attempts: Attempt[], now = Date.now()): boolean {
  const list = attempts.filter((a) => a.refId === WARMUP_ID).sort((a, b) => b.createdAt - a.createdAt);
  if (list.length === 0) return true;
  let streak = 0;
  for (const a of list) {
    if (a.correctCount === a.total) streak += 1;
    else break;
  }
  const gap = GAPS[Math.min(streak, GAPS.length - 1)];
  return dayNum(now) - dayNum(list[0].createdAt) >= gap;
}

/** 2 câu hỏi nhanh về dàn ý (ưu tiên dạng nêu cảm xúc – 2/3 số lần) */
export function buildWarmupSession(): QuizSession {
  const pool = shuffle(WARMUP_QUESTIONS);
  const cx = pool.filter((q) => q.id.startsWith('vd-k-cx'));
  const nv = pool.filter((q) => q.id.startsWith('vd-k-nv'));
  const questions = Math.random() < 2 / 3 ? [cx[0], nv[0]] : [nv[0], cx[0]];
  return {
    mode: 'review',
    refId: WARMUP_ID,
    title: '🖐️ Khởi động dàn ý',
    questions: questions.slice(0, WARMUP_SIZE),
    timeLimitSec: null,
  };
}

const SKIP_KEY = 'toan5-ha-ngan:warmup-skip';

/** Bé bấm "Để sau" → không hỏi lại trong ngày */
export function warmupSkippedToday(): boolean {
  try {
    return localStorage.getItem(SKIP_KEY) === dayKey(Date.now());
  } catch {
    return false;
  }
}

export function skipWarmupToday() {
  try {
    localStorage.setItem(SKIP_KEY, dayKey(Date.now()));
  } catch {
    /* trình duyệt chặn lưu – bỏ qua */
  }
}
