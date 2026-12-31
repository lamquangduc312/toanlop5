/**
 * Ôn tập từ vựng Tiếng Anh theo thuật toán lặp lại ngắt quãng SM-2 (tham khảo TOEIC Part 7).
 * Tự trích xuất từ vựng từ TA_CARDS (ta-u1..ta-u9) trong src/ta/deCuong.ts, không trùng lặp dữ liệu.
 */
import { TA_CARDS } from '../ta/deCuong';
import { lineParts, plainLine } from '../kh/deCuong';

export interface VocabItem {
  id: string;
  unit: number;
  unitLabel: string;
  word: string;
  ipa: string;
  meaning: string;
  tip?: string;
}

export type VocabRating = 1 | 2 | 3 | 4; // 1 Quên · 2 Khó · 3 Nhớ · 4 Dễ
export type VocabStatus = 'new' | 'weak' | 'due' | 'learning' | 'mastered' | 'ignored';

export interface VocabRecord {
  ease: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  nextReviewAt: number;
  lastRating: VocabRating;
  firstSeenAt: number;
}

export interface VocabStore {
  records: Record<string, VocabRecord>;
  ignored: Record<string, boolean>;
}

const STORE_KEY = 'toan5-ta-vocab:v1';
const AUTO_SPEAK_KEY = 'toan5-ta-vocab:auto-speak';
export const DAILY_NEW_VOCAB = 10;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Trích xuất danh sách từ vựng từ các thẻ `ta-u<n>` */
export const TA_VOCAB_LIST: VocabItem[] = (() => {
  const out: VocabItem[] = [];
  for (const card of TA_CARDS) {
    if (!card.id.startsWith('ta-u')) continue;
    const unit = Number(card.id.slice(4)) || 0;
    card.lines.forEach((line, idx) => {
      const plain = plainLine(line);
      const word = lineParts(line)
        .filter((p) => p.key)
        .map((p) => p.text)
        .join(' ')
        .trim();
      const ipaMatch = plain.match(/(\/[^/]+\/)/);
      const ipa = ipaMatch ? ipaMatch[1] : '';
      const dashIdx = plain.indexOf('–');
      const meaning = dashIdx >= 0 ? plain.slice(dashIdx + 1).trim() : '';
      if (word) {
        out.push({
          id: `${card.id}:${idx}`,
          unit,
          unitLabel: card.label,
          word,
          ipa,
          meaning,
          tip: card.tip,
        });
      }
    });
  }
  return out;
})();

export function loadVocabStore(): VocabStore {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<VocabStore>;
      return {
        records: parsed.records ?? {},
        ignored: parsed.ignored ?? {},
      };
    }
  } catch {
    // ignore
  }
  return { records: {}, ignored: {} };
}

export function saveVocabStore(store: VocabStore) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    // ignore
  }
}

export function loadAutoSpeak(): boolean {
  try {
    return localStorage.getItem(AUTO_SPEAK_KEY) !== '0';
  } catch {
    return true;
  }
}

export function saveAutoSpeak(on: boolean) {
  try {
    localStorage.setItem(AUTO_SPEAK_KEY, on ? '1' : '0');
  } catch {
    // ignore
  }
}

/** Cập nhật bản ghi SM-2 sau khi bé tự chấm 1..4 */
export function recordVocabReview(store: VocabStore, id: string, rating: VocabRating, now = Date.now()): VocabStore {
  const prev = store.records[id];
  // Đúng lại khi chưa tới hạn ôn → giữ lịch cũ, để làm đi làm lại trong một buổi không thành "Vững"
  if (prev && rating >= 3 && prev.intervalDays > 0 && now < prev.nextReviewAt) return store;
  let ease = prev?.ease ?? 2.5;
  let reps = prev?.reps ?? 0;
  let lapses = prev?.lapses ?? 0;
  let intervalDays = prev?.intervalDays ?? 0;
  let nextReviewAt = now;

  if (rating === 1) {
    reps = 0;
    lapses += 1;
    ease = Math.max(1.3, ease - 0.2);
    intervalDays = 0;
    nextReviewAt = now + 5 * 60 * 1000; // 5 phút
  } else if (rating === 2) {
    ease = Math.max(1.3, ease - 0.15);
    intervalDays = reps === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
    reps += 1;
    nextReviewAt = now + intervalDays * DAY_MS;
  } else if (rating === 3) {
    intervalDays = reps === 0 ? 1 : reps === 1 ? 4 : Math.max(1, Math.round(intervalDays * ease));
    reps += 1;
    nextReviewAt = now + intervalDays * DAY_MS;
  } else {
    ease = Math.min(3.0, ease + 0.1);
    intervalDays = reps === 0 ? 3 : reps === 1 ? 7 : Math.max(1, Math.round(intervalDays * ease * 1.3));
    reps += 1;
    nextReviewAt = now + intervalDays * DAY_MS;
  }

  return {
    ...store,
    records: {
      ...store.records,
      [id]: {
        ease,
        intervalDays,
        reps,
        lapses,
        nextReviewAt,
        lastRating: rating,
        firstSeenAt: prev?.firstSeenAt ?? now,
      },
    },
  };
}

export function vocabStatus(store: VocabStore, id: string, now = Date.now()): VocabStatus {
  if (store.ignored[id]) return 'ignored';
  const rec = store.records[id];
  if (!rec) return 'new';
  if (rec.nextReviewAt <= now) {
    if (rec.lapses >= 2 || rec.lastRating <= 2) return 'weak';
    return 'due';
  }
  if (rec.reps >= 2 && rec.lastRating >= 3) return 'mastered';
  return 'learning';
}

function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Xây dựng hàng đợi "Ôn hôm nay": hay quên → đến hạn → tối đa 10 từ mới/ngày */
export function buildTodayQueue(store: VocabStore, items: VocabItem[] = TA_VOCAB_LIST, now = Date.now()): VocabItem[] {
  const weak: VocabItem[] = [];
  const due: VocabItem[] = [];
  const fresh: VocabItem[] = [];

  const todayStart = startOfDay(now);
  let newTodayCount = 0;
  for (const rec of Object.values(store.records)) {
    if (rec.firstSeenAt >= todayStart) newTodayCount += 1;
  }

  for (const item of items) {
    const st = vocabStatus(store, item.id, now);
    if (st === 'weak') weak.push(item);
    else if (st === 'due') due.push(item);
    else if (st === 'new') fresh.push(item);
  }

  due.sort((a, b) => (store.records[a.id]?.nextReviewAt ?? 0) - (store.records[b.id]?.nextReviewAt ?? 0));
  const newQuota = Math.max(0, DAILY_NEW_VOCAB - newTodayCount);

  return [...weak, ...due, ...fresh.slice(0, newQuota)];
}
