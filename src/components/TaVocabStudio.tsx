import { Check, Eye, EyeOff, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  buildTodayQueue,
  buildWriteQueue,
  extraNewVocab,
  isStarred,
  loadAutoSpeak,
  needsWriting,
  recordVocabReview,
  saveAutoSpeak,
  TA_VOCAB_LIST,
  toggleVocabFlag,
  vocabFromWrong,
  vocabStatus,
  type VocabItem,
  type VocabRating,
  type VocabStatus,
  type VocabStore,
} from '../lib/taVocab';
import type { Vocab } from '../lib/useVocab';
import { WORD_BREAKDOWN } from '../ta/phonics';
import { speak } from '../lib/speech';
import RecordButton from './RecordButton';
import SpeakButton from './SpeakButton';
import VocabExample from './VocabExample';
import VocabPrint from './VocabPrint';
import VocabWrite, { type WriteBy } from './VocabWrite';

type Mode = 'flash' | 'write' | 'quiz' | 'list' | 'print';
export type Scope = 'today' | 'wrong' | 'star' | 'all' | number; // number = unit 1..9

const STATUS_META: Record<VocabStatus, { label: string; badge: string }> = {
  weak: { label: '💪 Hay quên', badge: 'bg-rose-100 text-rose-700' },
  due: { label: '🔥 Đến hạn', badge: 'bg-amber-100 text-amber-800' },
  new: { label: '🆕 Mới', badge: 'bg-sky-100 text-sky-700' },
  learning: { label: '⏳ Đang nhớ', badge: 'bg-indigo-100 text-indigo-700' },
  mastered: { label: '🌟 Vững', badge: 'bg-emerald-100 text-emerald-700' },
  ignored: { label: 'Đã thuộc hẳn', badge: 'bg-slate-100 text-slate-500' },
};

const RATING_BTNS: { r: VocabRating; label: string; sub: string; cls: string }[] = [
  { r: 1, label: '1 · Quên', sub: '5 phút', cls: 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100' },
  { r: 2, label: '2 · Khó', sub: '1 ngày', cls: 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100' },
  { r: 3, label: '3 · Nhớ', sub: '1–4 ngày', cls: 'border-sky-300 bg-sky-50 text-sky-700 hover:bg-sky-100' },
  { r: 4, label: '4 · Dễ', sub: '3–7 ngày', cls: 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
];

function makeQuizOptions(target: VocabItem): VocabItem[] {
  const others = TA_VOCAB_LIST.filter((x) => x.id !== target.id);
  const seed = [...target.id].reduce((s, c) => s + c.charCodeAt(0), 0);
  const picks: VocabItem[] = [target];
  for (let i = 1; i <= 3 && others.length >= i; i++) {
    const idx = (seed * i * 7 + i * 13) % others.length;
    const cand = others[idx];
    if (!picks.some((p) => p.id === cand.id)) picks.push(cand);
  }
  while (picks.length < 4 && others.length >= picks.length) {
    const cand = others.find((o) => !picks.some((p) => p.id === candId(o, picks)));
    if (!cand) break;
    picks.push(cand);
  }
  return picks.sort((a, b) => a.word.localeCompare(b.word));
}

function candId(o: VocabItem, picks: VocabItem[]) {
  return picks.some((p) => p.id === o.id) ? o.id : '';
}

const queueOf = (scope: Scope, store: VocabStore, wrongVocab: VocabItem[], mode: Mode = 'flash'): VocabItem[] => {
  if (scope === 'today') return mode === 'write' ? buildWriteQueue(store) : buildTodayQueue(store);
  if (scope === 'wrong') return wrongVocab;
  if (scope === 'star') return TA_VOCAB_LIST.filter((v) => isStarred(store, v.id));
  return TA_VOCAB_LIST.filter((v) => (scope === 'all' || v.unit === scope) && !store.ignored[v.id]);
};

export default function TaVocabStudio({ needReviewIds, vocab, initialScope = 'today' }: { needReviewIds: string[]; vocab: Vocab; initialScope?: Scope }) {
  const { store, update } = vocab;
  const [mode, setMode] = useState<Mode>('flash');
  const [writeBy, setWriteBy] = useState<WriteBy>('meaning');
  /** Đã chấm từ đang viết → lịch vừa đồng bộ về không được dựng lại hàng đợi */
  const [written, setWritten] = useState(false);
  const [scope, setScope] = useState<Scope>(initialScope);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(loadAutoSpeak);
  const [queue, setQueue] = useState<VocabItem[]>(() => queueOf(initialScope, store, []));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [requeued, setRequeued] = useState<Record<string, number>>({});

  const wrongVocab = useMemo(() => vocabFromWrong(needReviewIds), [needReviewIds]);
  const units = useMemo(() => [...new Set(TA_VOCAB_LIST.map((v) => v.unit))].sort((a, b) => a - b), []);

  const counts = useMemo(() => {
    const now = Date.now();
    let weak = 0;
    let due = 0;
    let mastered = 0;
    let unwritten = 0;
    let star = 0;
    for (const v of TA_VOCAB_LIST) {
      const st = vocabStatus(store, v.id, now);
      if (needsWriting(store, v.id)) unwritten++;
      if (isStarred(store, v.id)) star++;
      if (st === 'weak') weak++;
      else if (st === 'due') due++;
      else if (st === 'mastered' || st === 'ignored') mastered++;
    }
    return { weak, due, mastered, unwritten, star, total: TA_VOCAB_LIST.length };
  }, [store]);

  const resetQueue = (nextScope: Scope, nextMode: Mode = mode) => {
    setQueue(queueOf(nextScope, store, wrongVocab, nextMode));
    setWritten(false);
    setIdx(0);
    setFlipped(false);
    setQuizPicked(null);
    setRequeued({});
  };

  // Lịch ôn vừa đồng bộ về: dựng lại hàng đợi nếu bé chưa bắt đầu lượt này
  useEffect(() => {
    if (idx === 0 && !flipped && !quizPicked && !written) resetQueue(scope);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vocab.version]);

  const changeScope = (s: Scope) => {
    setScope(s);
    resetQueue(s);
  };

  const changeMode = (m: Mode) => {
    if (m === mode) return;
    setMode(m);
    // Viết từ có hàng đợi riêng; đổi sang / khỏi nó thì bắt đầu lượt mới
    if (m === 'write' || mode === 'write') resetQueue(scope, m);
  };

  const toggleAutoSpeak = () => {
    setAutoSpeak((v) => {
      const next = !v;
      saveAutoSpeak(next);
      return next;
    });
  };

  const current = queue[idx];

  // Tự đọc khi sang thẻ mới (chỉ sau khi user đã tương tác)
  useEffect(() => {
    if (autoSpeak && current && mode !== 'list' && mode !== 'print' && !(mode === 'write' && writeBy === 'meaning')) {
      // Không auto-speak ở lần render đầu tiên trên Safari; chỉ đọc khi idx hoặc mode đổi do người dùng
      if (idx > 0 || flipped === false) {
        // Giữ an toàn: nút 🔊 luôn sẵn sàng; chỉ tự đọc khi chuyển thẻ (idx > 0)
        if (idx > 0) speak(current.word);
      }
    }
  }, [idx, mode, autoSpeak, current, flipped, writeBy]);

  /** Quên / sai: gặp lại từ sau 3 thẻ (tối đa 3 lần một buổi) */
  const requeue = (item: VocabItem) => {
    if ((requeued[item.id] ?? 0) >= 3) return;
    setRequeued((m) => ({ ...m, [item.id]: (m[item.id] ?? 0) + 1 }));
    setQueue((q) => {
      const copy = [...q];
      copy.splice(Math.min(copy.length, idx + 4), 0, item);
      return copy;
    });
  };

  const handleRate = (r: VocabRating) => {
    if (!current) return;
    update(recordVocabReview(store, current.id, r));
    if (r === 1) requeue(current);

    setFlipped(false);
    setIdx((i) => i + 1);
  };

  const toggleIgnore = (id: string) => {
    update(toggleVocabFlag(store, id, 'ignored'));
  };

  const starButton = (v: VocabItem) => {
    const on = isStarred(store, v.id);
    return (
      <button
        type="button"
        onClick={() => update(toggleVocabFlag(store, v.id, 'star'))}
        aria-pressed={on}
        aria-label={`Khó nhớ: ${v.word}`}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-b-4 text-xl ${on ? 'border-amber-400 bg-amber-100 text-amber-600' : 'border-slate-200 bg-white text-slate-400'}`}
      >
        {on ? '★' : '☆'}
      </button>
    );
  };

  /** Hết phần hôm nay mà bé còn sức → thêm vài từ mới */
  const extra = scope === 'today' ? extraNewVocab(store) : [];
  const moreButton = extra.length > 0 && (
    <button
      type="button"
      onClick={() => {
        resetQueue('today');
        setQueue(extra);
      }}
      className="btn btn-orange px-4 py-2 text-base"
    >
      🆕 Học thêm {extra.length} từ mới
    </button>
  );

  const quizOptions = useMemo(() => (current ? makeQuizOptions(current) : []), [current]);

  const handleQuizPick = (opt: VocabItem) => {
    if (!current || quizPicked) return;
    setQuizPicked(opt.id);
    const ok = opt.id === current.id;
    update(recordVocabReview(store, current.id, ok ? 3 : 1));
    if (!ok) requeue(current);
    speak(current.word);
  };

  /** Viết đúng mà phải xem gợi ý → "Khó", chưa tính là đã viết được */
  const handleWrite = (ok: boolean, hinted: boolean) => {
    if (!current) return;
    update(recordVocabReview(store, current.id, !ok ? 1 : hinted ? 2 : 3, Date.now(), ok && !hinted));
    if (!ok) requeue(current);
    setWritten(true);
  };

  const listItems = useMemo(() => {
    if (typeof scope === 'number') return TA_VOCAB_LIST.filter((v) => v.unit === scope);
    if (scope === 'wrong') return wrongVocab;
    if (scope === 'star') return TA_VOCAB_LIST.filter((v) => isStarred(store, v.id));
    return TA_VOCAB_LIST;
  }, [scope, wrongVocab, store]);

  const printItems = scope === 'today' ? buildTodayQueue(store) : listItems;
  const printTitle = typeof scope === 'number' ? `Unit ${scope}` : { today: 'từ ôn hôm nay', wrong: 'từ câu hay sai', star: 'từ khó nhớ', all: 'Unit 1–9' }[scope];

  return (
    <div className="card space-y-3 p-4">
      {/* Thanh tiêu đề & số liệu */}
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-display text-xl font-extrabold text-slate-800">🃏 Từ vựng thông minh (SM-2)</h3>
        <span className="chip bg-emerald-100 text-emerald-700">🌟 Vững {counts.mastered}/{counts.total}</span>
        <span className="chip bg-slate-100 text-slate-600">{vocab.cloud ? '☁️ Lưu theo bé' : '📱 Lưu trên máy này'}</span>
        {counts.unwritten > 0 && <span className="chip bg-violet-100 text-violet-700">✍️ Chưa viết được {counts.unwritten}</span>}
        {counts.weak > 0 && <span className="chip bg-rose-100 text-rose-700">💪 Hay quên {counts.weak}</span>}
        {counts.due > 0 && <span className="chip bg-amber-100 text-amber-800">🔥 Đến hạn {counts.due}</span>}

        <div className="flex w-full flex-wrap gap-1.5 sm:ml-auto sm:w-auto">
          {(
            [
              ['flash', '🃏 Flashcard'],
              ['write', '✍️ Viết từ'],
              ['quiz', '🎯 Trắc nghiệm'],
              ['list', '📋 Bảng từ'],
              ['print', '🖨️ In phiếu'],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => changeMode(m)}
              className={`btn flex-auto whitespace-nowrap px-3 py-2 text-sm sm:flex-none ${mode === m ? 'btn-indigo' : 'btn-white'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Bộ lọc phạm vi */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => changeScope('today')}
          className={`inline-flex min-h-[44px] items-center rounded-2xl border-2 px-3.5 py-2 text-sm font-bold ${scope === 'today' ? 'border-orange-400 bg-orange-100 text-orange-800' : 'border-slate-200 bg-white text-slate-600'}`}
        >
          🔥 Ôn hôm nay
        </button>
        {wrongVocab.length > 0 && (
          <button
            type="button"
            onClick={() => changeScope('wrong')}
            className={`inline-flex min-h-[44px] items-center rounded-2xl border-2 px-3.5 py-2 text-sm font-bold ${scope === 'wrong' ? 'border-rose-400 bg-rose-100 text-rose-800' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            ⚠️ Từ câu hay sai ({wrongVocab.length})
          </button>
        )}
        {(counts.star > 0 || scope === 'star') && (
          <button
            type="button"
            onClick={() => changeScope('star')}
            className={`inline-flex min-h-[44px] items-center rounded-2xl border-2 px-3.5 py-2 text-sm font-bold ${scope === 'star' ? 'border-amber-400 bg-amber-100 text-amber-800' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            ⭐ Khó nhớ ({counts.star})
          </button>
        )}
        <button
          type="button"
          onClick={() => changeScope('all')}
          className={`inline-flex min-h-[44px] items-center rounded-2xl border-2 px-3.5 py-2 text-sm font-bold ${scope === 'all' ? 'border-indigo-400 bg-indigo-100 text-indigo-800' : 'border-slate-200 bg-white text-slate-600'}`}
        >
          Tất cả ({counts.total})
        </button>
        <select
          value={typeof scope === 'number' ? scope : ''}
          onChange={(e) => changeScope(e.target.value ? Number(e.target.value) : 'today')}
          aria-label="Lọc theo Unit"
          className="min-h-[44px] rounded-2xl border-2 border-slate-200 bg-white px-3 py-2 text-base font-bold text-slate-700 outline-none focus:border-indigo-400"
        >
          <option value="">Chọn Unit…</option>
          {units.map((u) => (
            <option key={u} value={u}>
              Unit {u}
            </option>
          ))}
        </select>

        {mode !== 'list' && mode !== 'print' && (
          <button
            type="button"
            onClick={toggleAutoSpeak}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-600 sm:ml-auto"
            title="Tự đọc khi sang thẻ mới"
          >
            {autoSpeak ? <Volume2 className="h-4 w-4 text-orange-500" /> : <VolumeX className="h-4 w-4" />} Tự đọc
          </button>
        )}
      </div>

      {/* Chế độ Flashcard */}
      {mode === 'flash' && (
        <div>
          {!current ? (
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
              <p className="font-display text-2xl font-extrabold text-emerald-700">🎉 Xong hàng đợi hôm nay!</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {moreButton}
                <button type="button" onClick={() => changeScope('all')} className="btn btn-indigo px-4 py-2 text-base">
                  Xem tất cả từ
                </button>
                <button type="button" onClick={() => resetQueue(scope)} className="btn btn-white px-4 py-2 text-base">
                  <RotateCcw className="h-4 w-4" /> Ôn lại lượt này
                </button>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border-2 border-sky-200 bg-sky-50/60 p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span className={`chip ${STATUS_META[vocabStatus(store, current.id)].badge}`}>
                  {STATUS_META[vocabStatus(store, current.id)].label} · {current.unitLabel}
                </span>
                <span className="ml-auto text-slate-500">
                  Thẻ {Math.min(idx + 1, queue.length)} / {queue.length}
                </span>
                {starButton(current)}
              </div>

              <div className="my-5 text-center">
                <p className="font-display text-4xl font-extrabold text-slate-800">{current.word}</p>
                {current.ipa && <p className="mt-1 font-sans text-lg font-medium text-indigo-600">{current.ipa}</p>}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <SpeakButton text={current.word} big />
                  <RecordButton key={current.id} text={current.word} />
                </div>
              </div>

              {!flipped ? (
                <button type="button" onClick={() => setFlipped(true)} className="btn btn-indigo w-full py-3 text-lg">
                  <Eye className="h-5 w-5" /> Lật xem nghĩa
                </button>
              ) : (
                <div className="space-y-3 border-t-2 border-sky-200/70 pt-4 text-center">
                  <p className="font-display text-2xl font-bold text-emerald-700">{current.meaning}</p>
                  {WORD_BREAKDOWN[current.word.toLowerCase()] && (
                    <div className="mx-auto w-fit rounded-xl bg-indigo-50 px-3 py-1.5 text-sm text-indigo-900">
                      <span className="font-bold">{WORD_BREAKDOWN[current.word.toLowerCase()].syllables}</span>
                      {' · '}
                      <span>{WORD_BREAKDOWN[current.word.toLowerCase()].why}</span>
                    </div>
                  )}
                  {current.tip && <p className="mx-auto w-fit rounded-xl bg-slate-800 px-3 py-1 text-sm font-bold text-white">💡 {current.tip}</p>}
                  <VocabExample item={current} />
                  <div className="grid grid-cols-2 gap-2 pt-2 sm:grid-cols-4">
                    {RATING_BTNS.map((b) => (
                      <button
                        key={b.r}
                        type="button"
                        onClick={() => handleRate(b.r)}
                        className={`flex flex-col items-center rounded-2xl border-2 border-b-4 px-2 py-2.5 font-display font-bold transition active:translate-y-0.5 ${b.cls}`}
                      >
                        <span className="text-base">{b.label}</span>
                        <span className="text-[11px] font-semibold opacity-75">{b.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Chế độ Viết từ */}
      {mode === 'write' &&
        (!current ? (
          <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
            <p className="font-display text-2xl font-extrabold text-emerald-700">🎉 Viết xong lượt này!</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {moreButton}
              <button type="button" onClick={() => resetQueue(scope)} className="btn btn-indigo px-4 py-2 text-base">
                <RotateCcw className="h-4 w-4" /> Viết tiếp
              </button>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl border-2 border-pink-200 bg-pink-50/50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
              <div className="flex gap-1.5">
                {(
                  [
                    ['meaning', '👀 Nhìn nghĩa'],
                    ['audio', '🎧 Nghe'],
                  ] as const
                ).map(([by, label]) => (
                  <button
                    key={by}
                    type="button"
                    aria-pressed={writeBy === by}
                    onClick={() => setWriteBy(by)}
                    className={`min-h-[44px] rounded-2xl border-2 px-3 py-1.5 ${writeBy === by ? 'border-pink-400 bg-pink-100 text-pink-800' : 'border-slate-200 bg-white text-slate-600'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span className="ml-auto text-slate-500">
                {current.unitLabel} · {idx + 1} / {queue.length}
              </span>
              {starButton(current)}
            </div>
            <VocabWrite
              key={`${idx}:${current.id}`}
              item={current}
              by={writeBy}
              focus={idx > 0}
              onResult={handleWrite}
              onNext={() => {
                setWritten(false);
                setIdx((i) => i + 1);
              }}
            />
          </div>
        ))}

      {/* Chế độ Trắc nghiệm từ vựng */}
      {mode === 'quiz' && (
        <div>
          {!current ? (
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
              <p className="font-display text-2xl font-extrabold text-emerald-700">🎉 Đã hoàn thành lượt trắc nghiệm!</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {moreButton}
                <button type="button" onClick={() => resetQueue(scope)} className="btn btn-indigo px-4 py-2 text-base">
                  <RotateCcw className="h-4 w-4" /> Làm lại
                </button>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border-2 border-indigo-200 bg-indigo-50/50 p-5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>{current.unitLabel}</span>
                <span>
                  Câu {Math.min(idx + 1, queue.length)} / {queue.length}
                </span>
              </div>
              <div className="my-4 text-center">
                <p className="font-display text-3xl font-extrabold text-slate-800">{current.word}</p>
                {current.ipa && <p className="mt-1 text-base text-indigo-600">{current.ipa}</p>}
                <div className="mt-2 flex justify-center">
                  <SpeakButton text={current.word} big />
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {quizOptions.map((opt) => {
                  const picked = quizPicked === opt.id;
                  const right = opt.id === current.id;
                  let cls = 'border-slate-200 bg-white hover:border-indigo-300';
                  if (quizPicked && right) cls = 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200';
                  else if (quizPicked && picked && !right) cls = 'border-red-300 bg-red-50 ring-2 ring-red-200';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(quizPicked)}
                      onClick={() => handleQuizPick(opt)}
                      className={`rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-base font-bold text-slate-700 transition ${cls}`}
                    >
                      {opt.meaning || opt.word}
                    </button>
                  );
                })}
              </div>
              {quizPicked && (
                <div className="mt-4">
                  <VocabExample item={current} />
                </div>
              )}
              {quizPicked && (
                <button
                  type="button"
                  onClick={() => {
                    setQuizPicked(null);
                    setIdx((i) => i + 1);
                  }}
                  className="btn btn-indigo mt-4 w-full py-2.5 text-base"
                >
                  Câu tiếp →
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {mode === 'print' && <VocabPrint items={printItems} title={printTitle} store={store} />}

      {/* Chế độ Bảng từ */}
      {mode === 'list' && (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {listItems.map((v) => {
            const st = vocabStatus(store, v.id);
            const ignored = st === 'ignored';
            return (
              <div
                key={v.id}
                className={`flex min-w-0 items-center gap-2 rounded-2xl border-2 p-2.5 ${ignored ? 'border-slate-100 bg-slate-50 opacity-60' : 'border-slate-100 bg-white'}`}
              >
                <SpeakButton text={v.word} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-display text-base font-bold text-slate-800">{v.word}</span>
                    {v.ipa && <span className="text-xs text-indigo-600">{v.ipa}</span>}
                  </div>
                  <p className="truncate text-sm text-slate-600">{v.meaning}</p>
                  {v.example && <p className="text-sm italic text-slate-500">{v.example[0]}</p>}
                </div>
                {starButton(v)}
                <button
                  type="button"
                  onClick={() => toggleIgnore(v.id)}
                  title={ignored ? 'Bỏ đánh dấu đã thuộc hẳn' : 'Đánh dấu đã thuộc hẳn'}
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-b-4 text-sm font-bold ${
                    ignored ? 'border-emerald-300 bg-emerald-50 text-emerald-600' : 'border-slate-200 bg-white text-slate-400 hover:text-emerald-600'
                  }`}
                >
                  {ignored ? <Check className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
