/**
 * Ôn tập từ vựng Tiếng Anh theo thuật toán lặp lại ngắt quãng SM-2 (tham khảo TOEIC Part 7).
 * Tự trích xuất từ vựng từ TA_CARDS (ta-u1..ta-u9) trong src/ta/deCuong.ts, không trùng lặp dữ liệu.
 */
import { TA_CARDS } from '../ta/deCuong';
import { TA_EXAMPLES } from '../ta/examples';
import { TA_QUESTIONS } from '../tiengAnh';
import type { Attempt, Question } from '../types';
import { clozeId, lineParts, plainLine } from '../kh/deCuong';

export interface VocabItem {
  id: string;
  unit: number;
  unitLabel: string;
  word: string;
  ipa: string;
  meaning: string;
  /** Mẹo của riêng từ này (tách từ mẹo chung của Unit) */
  tip?: string;
  /** Mọi cách viết được chấp nhận, vd theatre / theater */
  spellings: string[];
  /** Câu ví dụ [tiếng Anh, nghĩa] */
  example?: [en: string, vi: string];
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
  /** Lần ôn gần nhất (bản lưu cũ không có → suy từ lịch, xem reviewedAt) */
  updatedAt?: number;
  /** Lần gần nhất tự viết đúng từ; 0 = vừa viết sai, phải viết lại. Cần có mới tính "Vững" */
  writtenAt?: number;
}

export interface VocabStore {
  records: Record<string, VocabRecord>;
  ignored: Record<string, boolean>;
  /** Lúc bật / tắt "Đã thuộc hẳn" – để gộp giữa các máy */
  ignoredAt?: Record<string, number>;
}

const STORE_KEY = 'toan5-ta-vocab:v1';
const AUTO_SPEAK_KEY = 'toan5-ta-vocab:auto-speak';
export const DAILY_NEW_VOCAB = 10;
const DAY_MS = 24 * 60 * 60 * 1000;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Mẹo của Unit gồm nhiều ý ngăn bằng " · " → chỉ giữ ý có nhắc tới từ */
function tipFor(word: string, tip?: string): string | undefined {
  const re = new RegExp(`(?<![a-z])${escapeRe(word)}(?![a-z])`, 'i');
  return tip?.split(' · ').filter((part) => re.test(part)).join(' · ') || undefined;
}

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
          tip: tipFor(word, card.tip),
          spellings: line.match(/\[([^\]]+)\]/)?.[1].split('|') ?? [word],
          example: TA_EXAMPLES[word],
        });
      }
    });
  }
  return out;
})();

const storeKey = (childId: string | null) => (childId ? `${STORE_KEY}:${childId}` : STORE_KEY);
const ADOPTED_KEY = `${STORE_KEY}:adopted`;

const parseStore = (raw: string): VocabStore => {
  const p = JSON.parse(raw) as Partial<VocabStore>;
  return { records: p.records ?? {}, ignored: p.ignored ?? {}, ignoredAt: p.ignoredAt ?? {} };
};

/** Lịch ôn của một bé (null = chưa đăng nhập). Bé đầu tiên mở trên máy nhận lịch ôn cũ lưu chung của máy. */
export function loadVocabStore(childId: string | null): VocabStore {
  try {
    const raw = localStorage.getItem(storeKey(childId));
    if (raw) return parseStore(raw);
    const old = childId && !localStorage.getItem(ADOPTED_KEY) ? localStorage.getItem(STORE_KEY) : null;
    if (childId && old) {
      const store = parseStore(old);
      saveVocabStore(childId, store);
      localStorage.setItem(ADOPTED_KEY, childId);
      return store;
    }
  } catch {
    // ignore
  }
  return { records: {}, ignored: {}, ignoredAt: {} };
}

/** Thời điểm ôn gần nhất của một từ */
export const reviewedAt = (r: VocabRecord): number => r.updatedAt ?? r.nextReviewAt - (r.intervalDays > 0 ? r.intervalDays * DAY_MS : 5 * 60 * 1000);

/** Gộp lịch ôn của hai máy: mỗi từ lấy lần ôn mới hơn */
export function mergeVocabStores(a: VocabStore, b: VocabStore): VocabStore {
  const records = { ...a.records };
  for (const [id, r] of Object.entries(b.records)) {
    const mine = records[id];
    const [win, lose] = !mine || reviewedAt(r) > reviewedAt(mine) ? [r, mine] : [mine, r];
    records[id] = win.writtenAt === undefined && lose?.writtenAt !== undefined ? { ...win, writtenAt: lose.writtenAt } : win;
  }
  const ignored = { ...a.ignored };
  const ignoredAt = { ...a.ignoredAt };
  for (const [id, on] of Object.entries(b.ignored)) {
    const at = b.ignoredAt?.[id] ?? 0;
    if (ignored[id] === undefined || at > (ignoredAt[id] ?? 0)) {
      ignored[id] = on;
      ignoredAt[id] = at;
    }
  }
  return { records, ignored, ignoredAt };
}

export function saveVocabStore(childId: string | null, store: VocabStore) {
  try {
    localStorage.setItem(storeKey(childId), JSON.stringify(store));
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

/** Cập nhật bản ghi SM-2 sau khi bé tự chấm 1..4. `wrote`: bé tự viết từ và viết đúng / sai (không có = không phải bài viết) */
export function recordVocabReview(store: VocabStore, id: string, rating: VocabRating, now = Date.now(), wrote?: boolean): VocabStore {
  const prev = store.records[id];
  // Đúng lại khi chưa tới hạn ôn → giữ lịch cũ, để làm đi làm lại trong một buổi không thành "Vững"
  if (prev && rating >= 3 && prev.intervalDays > 0 && now < prev.nextReviewAt)
    return wrote ? { ...store, records: { ...store.records, [id]: { ...prev, updatedAt: now, writtenAt: now } } } : store;
  const writtenAt = wrote === undefined ? prev?.writtenAt : wrote ? now : 0;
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
        updatedAt: now,
        ...(writtenAt === undefined ? {} : { writtenAt }),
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
  if (rec.reps >= 2 && rec.lastRating >= 3 && rec.writtenAt) return 'mastered';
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

/**
 * ⭐ Khó nhớ: lưu chung trong `ignored` với khoá "star:<mã từ>" – quy tắc Firestore `taVocab` chỉ cho các trường đã khai báo,
 * nên không thêm trường mới (phụ huynh khỏi phải Publish lại); việc gộp giữa các máy cũng dùng chung.
 */
const starKey = (id: string) => `star:${id}`;
export const isStarred = (store: VocabStore, id: string) => Boolean(store.ignored[starKey(id)]);

/** Bật / tắt một cờ của từ: đã thuộc hẳn hoặc khó nhớ */
export function toggleVocabFlag(store: VocabStore, id: string, flag: 'ignored' | 'star'): VocabStore {
  const key = flag === 'star' ? starKey(id) : id;
  return { ...store, ignored: { ...store.ignored, [key]: !store.ignored[key] }, ignoredAt: { ...store.ignoredAt, [key]: Date.now() } };
}

/** Từ mới tiếp theo khi bé muốn học thêm ngoài phần hôm nay */
export const EXTRA_NEW_VOCAB = 5;
export const extraNewVocab = (store: VocabStore) => TA_VOCAB_LIST.filter((v) => vocabStatus(store, v.id) === 'new').slice(0, EXTRA_NEW_VOCAB);

/** Đã học nhưng chưa tự viết đúng lần nào */
export const needsWriting = (store: VocabStore, id: string) => !store.ignored[id] && Boolean(store.records[id]) && !store.records[id].writtenAt;

/** Hàng đợi Viết từ hôm nay: như Ôn hôm nay, chen thêm từ đã học mà chưa viết được (đứng trước từ mới) */
export function buildWriteQueue(store: VocabStore, now = Date.now()): VocabItem[] {
  const today = buildTodayQueue(store, TA_VOCAB_LIST, now);
  const isNew = (v: VocabItem) => !store.records[v.id];
  const extra = TA_VOCAB_LIST.filter((v) => needsWriting(store, v.id) && !today.includes(v));
  return [...today.filter((v) => !isNew(v)), ...extra, ...today.filter(isNew)];
}

// ---------- Nối với các tab khác ----------
const stripMarks = (s: string) => s.replace(/[[\]]/g, '').toLowerCase();
/** Cụm dài xét trước, để "funfair" không bị tính là "fun" */
const WORD_PATTERNS = [...TA_VOCAB_LIST]
  .sort((a, b) => b.word.length - a.word.length)
  .map((item) => ({ item, re: new RegExp(`(?<![a-z])${escapeRe(item.word.toLowerCase())}(?![a-z])`, 'g') }));

/** Từ vựng có mặt trong câu hỏi: đề bài, phương án, lời giải, đoạn nghe */
export function vocabInQuestion(q: Question): VocabItem[] {
  let text = stripMarks([q.prompt, q.explanation, q.audio ?? '', ...(q.type === 'mc' ? q.options : [])].join(' | '));
  const out: VocabItem[] = [];
  for (const { item, re } of WORD_PATTERNS) {
    const rest = text.replace(re, ' | ');
    if (rest !== text) out.push(item);
    text = rest;
  }
  return out;
}

/** Từ vựng trong các câu Tiếng Anh bé còn sai */
export function vocabFromWrong(needReviewIds: string[]): VocabItem[] {
  const wrong = new Set(needReviewIds);
  const ids = new Set(TA_QUESTIONS.filter((q) => wrong.has(q.id)).flatMap((q) => vocabInQuestion(q).map((v) => v.id)));
  for (const id of needReviewIds) if (QUESTION_VOCAB[id]) ids.add(QUESTION_VOCAB[id]);
  return TA_VOCAB_LIST.filter((v) => ids.has(v.id));
}

/** Câu hỏi có đáp án là đúng một từ vựng → mã từ (điền từ khoá của thẻ, viết từ, nghe từ) */
const QUESTION_VOCAB: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const card of TA_CARDS) {
    if (!card.id.startsWith('ta-u')) continue;
    let n = 0;
    card.lines.forEach((line, idx) => {
      for (const p of lineParts(line)) if (p.key) out[clozeId(card.id, ++n)] = `${card.id}:${idx}`;
    });
  }
  const byWord = new Map(TA_VOCAB_LIST.map((v) => [v.word.toLowerCase(), v.id]));
  for (const q of TA_QUESTIONS) {
    if (q.topicId !== 'ta-tu-vung' && q.topicId !== 'ta-nghe') continue;
    const answers = q.type === 'input' ? q.answers : q.type === 'mc' ? [q.options[q.answer]] : [];
    const id = answers.map((a) => byWord.get(a.toLowerCase())).find(Boolean);
    if (id) out[q.id] = id;
  }
  return out;
})();

/** Trong đó, câu bé phải tự viết từ */
const WRITE_QUESTIONS = new Set([...Object.keys(QUESTION_VOCAB).filter((id) => id.startsWith('dc-')), ...TA_QUESTIONS.filter((q) => q.type === 'input').map((q) => q.id)]);

/**
 * Tính cả từ bé đã làm ở thẻ Học thuộc, luyện chủ đề và đề: đúng = "Nhớ", sai = "Quên".
 * Chỉ xét bài làm sau lần ôn gần nhất của từ → gọi lại nhiều lần vẫn cho cùng kết quả.
 */
export function applyAttempts(store: VocabStore, attempts: Attempt[]): VocabStore {
  let next = store;
  const lastWrite: Record<string, { ok: boolean; at: number }> = {};
  for (const a of [...attempts].sort((x, y) => x.createdAt - y.createdAt))
    for (const r of a.results ?? []) {
      const id = QUESTION_VOCAB[r.questionId];
      if (!id) continue;
      const wrote = WRITE_QUESTIONS.has(r.questionId) ? r.correct : undefined;
      if (wrote !== undefined) lastWrite[id] = { ok: wrote, at: a.createdAt };
      const rec = next.records[id];
      if (rec && reviewedAt(rec) >= a.createdAt) continue;
      next = recordVocabReview(next, id, r.correct ? 3 : 1, a.createdAt, wrote);
    }
  // Lịch ôn lưu trước khi có "đã viết đúng": lấy lại từ bài cũ
  const fill = Object.entries(lastWrite).filter(([id, w]) => w.ok && next.records[id]?.writtenAt === undefined);
  if (fill.length) {
    const records = { ...next.records };
    for (const [id, w] of fill) records[id] = { ...records[id], writtenAt: w.at };
    next = { ...next, records };
  }
  return next;
}

export interface VocabCount {
  total: number;
  mastered: number;
  /** Hay quên + đến hạn */
  due: number;
  seen: number;
}

export function countVocab(store: VocabStore, unit?: number, now = Date.now()): VocabCount {
  const out: VocabCount = { total: 0, mastered: 0, due: 0, seen: 0 };
  for (const v of TA_VOCAB_LIST) {
    if (unit !== undefined && v.unit !== unit) continue;
    out.total += 1;
    const st = vocabStatus(store, v.id, now);
    if (st !== 'new') out.seen += 1;
    if (st === 'mastered' || st === 'ignored') out.mastered += 1;
    if (st === 'weak' || st === 'due') out.due += 1;
  }
  return out;
}
