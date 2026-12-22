import { ChevronDown } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FIGURES } from '../figures';
import VnMap from './VnMap';
import PcScreen from './PcScreen';
import SpeakButton from './SpeakButton';
import { speakablePrompt } from '../lib/speech';
import { TOPICS } from '../mockData';
import { OPTION_LETTERS, SEP, correctAnswerText, isCorrect, questionPoints, seededShuffle, splitValue, userAnswerText } from '../lib/grading';
import { PASSAGES } from '../tiengViet';
import type { MatchQuestion, OrderQuestion, Question, SelfQuestion } from '../types';

interface Props {
  question: Question;
  index: number;
  value: string;
  onChange?: (value: string) => void;
  /** Khoá lựa chọn (sau khi chấm) */
  locked?: boolean;
  /** Hiện đúng/sai + hướng dẫn giải */
  showFeedback?: boolean;
  onEnter?: () => void;
  autoFocus?: boolean;
}

const LETTER_STYLES = [
  'bg-sky-100 text-sky-700',
  'bg-violet-100 text-violet-700',
  'bg-amber-100 text-amber-800',
  'bg-emerald-100 text-emerald-700',
];

const PRAISES = ['🎉 Chính xác! Giỏi quá!', '🌟 Đúng rồi! Tuyệt vời!', '👏 Hay lắm!', '🚀 Quá đỉnh! Làm tiếp nào!', '💯 Chuẩn luôn!'];

/** Chọn lời khen cố định theo câu hỏi để không đổi khi giao diện vẽ lại */
function praiseFor(id: string) {
  const sum = [...id].reduce((s, ch) => s + ch.charCodeAt(0), 0);
  return PRAISES[sum % PRAISES.length];
}

/** Hình vẽ của câu hỏi (SVG soạn sẵn trong src/figures.ts) */
export function Figure({ svg, className = '' }: { svg: string; className?: string }) {
  const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
    <div
      className={`mx-auto mt-4 w-full max-w-sm rounded-2xl border-2 border-slate-100 bg-white p-3 [&>svg]:h-auto [&>svg]:w-full ${className}`}
      role="img"
      aria-label="Hình vẽ minh hoạ"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/** Bài đã thu gọn – giữ nguyên khi bé chuyển sang câu khác cùng bài đọc */
const collapsedPassages = new Set<string>();

/** Tô sáng manh mối trong một đoạn văn bản nếu khớp */
function renderWithClue(text: string, clue?: string) {
  if (!clue) return text;
  const idx = text.toLowerCase().indexOf(clue.toLowerCase());
  if (idx < 0) return text;
  const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-amber-200 px-1 font-semibold text-slate-900">{text.slice(idx, idx + clue.length)}</mark>
      {text.slice(idx + clue.length)}
    </>
  );
}

/** Bài đọc của câu đọc hiểu – thu gọn / mở rộng được; sau khi kiểm tra hiện manh mối & nút dịch */
export function PassageBox({ id, clue, showFeedback }: { id: string; clue?: string; showFeedback?: boolean }) {
  const p = PASSAGES[id];
  const [open, setOpenState] = useState(() => !collapsedPassages.has(id));
  const [showVi, setShowVi] = useState(false);
  const setOpen = (f: (o: boolean) => boolean) =>
    setOpenState((o) => {
      const next = f(o);
      if (next) collapsedPassages.delete(id);
      else collapsedPassages.add(id);
      return next;
    });
  if (!p) return null;
  const activeClue = showFeedback ? clue : undefined;
  const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
    <div className="mb-4 rounded-2xl border-2 border-sky-200 bg-sky-50/70 lg:mb-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 px-4 py-2.5 text-left font-display text-lg font-bold text-sky-700"
        aria-expanded={open}
      >
        <span aria-hidden>📜</span>
        <span className="min-w-0 flex-1">Bài đọc: {p.title}</span>
        <span className="hidden text-sm font-semibold text-sky-500 sm:inline">{open ? 'Thu gọn' : 'Mở bài đọc'}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="max-h-[50vh] overflow-y-auto border-t-2 lg:max-h-[calc(100vh-17rem)] border-sky-100 px-4 pb-4 pt-3">
          {id.startsWith('ta-') && <SpeakButton text={p.text} big className="mb-3" />}
          {p.poem ? (
            <div className="columns-2 gap-6 text-[15px] leading-relaxed text-slate-700 sm:gap-10 sm:text-[17px]">
              {p.text.split('\n\n').map((stanza, i) => (
                <p key={i} className="mb-4 break-inside-avoid whitespace-pre-line">
                  {stanza}
                </p>
              ))}
            </div>
          ) : (
            <div className="space-y-2 text-[17px] leading-relaxed text-slate-700">
              {p.text.split('\n').map((para, i) => (
                <p key={i} className="whitespace-pre-line indent-6">
                  {renderWithClue(para, activeClue)}
                </p>
              ))}
            </div>
          )}
          {p.author && <p className="mt-2 text-right text-sm italic text-slate-500">{p.author}</p>}
          {showFeedback && p.translation && (
            <div className="mt-3 border-t border-sky-200 pt-2.5">
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="btn btn-white px-3 py-1.5 text-sm"
              >
                {showVi ? 'Ẩn dịch tiếng Việt' : '🇻🇳 Xem dịch bài đọc'}
              </button>
              {showVi && <p className="mt-2 rounded-xl bg-white/80 p-3 text-sm leading-relaxed text-slate-700">{p.translation}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function OrderInput({ q, value, onChange, locked }: { q: OrderQuestion; value: string; onChange?: (v: string) => void; locked?: boolean }) {
  const pool = useMemo(() => seededShuffle(q.items, q.id), [q.items, q.id]);
  const chosen = value ? splitValue(value) : [];
  const remaining = pool.filter((item) => !chosen.includes(item));
  const set = (list: string[]) => onChange?.(list.join(SEP));

  // Tiếng Anh: thẻ là từ ngắn → xếp thành hàng như một câu, không phải danh sách dọc (bé khỏi kéo trang)
  if (q.topicId.startsWith('ta-'))
    const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
      <div className="mt-5 space-y-3">
        <div className="flex min-h-[64px] flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/60 p-3">
          {chosen.length === 0 ? (
            <p className="w-full py-2 text-center text-slate-400">👇 Bấm lần lượt các từ theo đúng thứ tự</p>
          ) : (
            chosen.map((item) => (
              <button
                key={item}
                type="button"
                disabled={locked}
                onClick={() => set(chosen.filter((x) => x !== item))}
                className="rounded-xl border-2 border-b-4 border-indigo-300 bg-white px-3 py-2 text-lg font-medium text-slate-800 disabled:cursor-default"
                title="Bấm để bỏ ra"
              >
                {item}
              </button>
            ))
          )}
        </div>
        {!locked && remaining.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {remaining.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => set([...chosen, item])}
                className="rounded-xl border-2 border-b-4 border-slate-200 bg-white px-3 py-2 text-lg text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 active:translate-y-0.5"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    );

  const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
    <div className="mt-5 space-y-3">
      <div className="min-h-[64px] rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/60 p-3">
        {chosen.length === 0 ? (
          <p className="py-2 text-center text-slate-400">👇 Bấm lần lượt các thẻ bên dưới theo đúng thứ tự</p>
        ) : (
          <ol className="space-y-2">
            {chosen.map((item, i) => (
              <li key={item}>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => set(chosen.filter((x) => x !== item))}
                  className="flex w-full items-start gap-2 rounded-xl border-2 border-b-4 border-indigo-300 bg-white px-3 py-2 text-left text-lg text-slate-800 disabled:cursor-default"
                  title="Bấm để bỏ ra"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-indigo-500 font-display text-sm font-bold text-white">{i + 1}</span>
                  <span>{item}</span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
      {!locked && remaining.length > 0 && (
        <div className="space-y-2">
          {remaining.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => set([...chosen, item])}
              className="block w-full rounded-xl border-2 border-b-4 border-slate-200 bg-white px-3 py-2 text-left text-lg text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 active:translate-y-0.5"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function MatchInput({ q, value, onChange, locked }: { q: MatchQuestion; value: string; onChange?: (v: string) => void; locked?: boolean }) {
  // Vế phải có thể trùng nhau (vd nhiều câu cùng "Nghĩa gốc") → chỉ hiện mỗi lựa chọn một lần
  const rights = useMemo(() => seededShuffle([...new Set(q.pairs.map((p) => p[1]))], q.id), [q.pairs, q.id]);
  const chosen = value ? splitValue(value) : q.pairs.map(() => '');
  const setAt = (i: number, right: string) => {
    const next = q.pairs.map((_, k) => chosen[k] ?? '');
    next[i] = right;
    onChange?.(next.join(SEP));
  };

  const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
    <div className="mt-5 space-y-2.5">
      {q.pairs.map(([left], i) => (
        <div key={left} className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-slate-100 bg-slate-50/70 p-2.5">
          <span className="min-w-[8rem] flex-1 rounded-xl bg-white px-3 py-2 text-lg font-medium text-slate-800">{left}</span>
          <span className="font-display text-xl text-slate-400" aria-hidden>
            ➜
          </span>
          <select
            value={chosen[i] ?? ''}
            disabled={locked}
            onChange={(e) => setAt(i, e.target.value)}
            aria-label={`Nối với ${left}`}
            className="min-w-[8rem] max-w-full flex-1 rounded-xl border-2 border-b-4 border-slate-200 bg-white px-3 py-2 text-lg text-slate-800 outline-none focus:border-pink-400 disabled:opacity-90"
          >
            <option value="">— chọn —</option>
            {rights.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}

function SelfInput({ q, value, onChange, locked }: { q: SelfQuestion; value: string; onChange?: (v: string) => void; locked?: boolean }) {
  const [draft, setDraft] = useState('');
  const [reveal, setReveal] = useState(false);
  const showSample = reveal || locked;

  const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
    <div className="mt-5 space-y-3">
      {!locked && (
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={4}
          placeholder="Em viết câu trả lời vào đây (hoặc viết ra vở), rồi bấm “Xem đáp án mẫu” để tự chấm…"
          className="w-full rounded-2xl border-2 border-b-4 border-slate-200 bg-white p-4 text-lg outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
        />
      )}
      {!showSample ? (
        <button type="button" onClick={() => setReveal(true)} className="btn btn-white">
          👀 Xem đáp án mẫu
        </button>
      ) : (
        <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 p-4 animate-pop">
          <p className="font-display text-lg font-bold text-sky-700">📝 Đáp án mẫu</p>
          <p className="mt-1 whitespace-pre-line leading-relaxed text-slate-700">{q.sampleAnswer}</p>
          {!locked && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-slate-600">So với đáp án mẫu, bài của em:</span>
              <button
                type="button"
                onClick={() => onChange?.('yes')}
                className={`btn px-3 py-1.5 text-base ${value === 'yes' ? 'border-emerald-700 bg-emerald-500 text-white' : 'btn-white'}`}
              >
                ✅ Đúng / đủ ý
              </button>
              <button type="button" onClick={() => onChange?.('no')} className={`btn px-3 py-1.5 text-base ${value === 'no' ? 'btn-orange' : 'btn-white'}`}>
                🤔 Chưa đúng / thiếu ý
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function QuestionCard({ question: q, index, value, onChange, locked, showFeedback, onEnter, autoFocus }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const topic = TOPICS.find((t) => t.id === q.topicId);
  const correct = showFeedback ? isCorrect(q, value) : null;
  const figure = q.figure ? FIGURES[q.figure] : undefined;
  /** Hình đặt bên phải đề bài (câu có bài đọc thì bài đọc đã chiếm cột bên) */
  const mapLayer = q.type === 'mc' ? q.map : undefined;
  const pcScreen = q.type === 'mc' ? q.screen : undefined;
  const sideFigure = Boolean((figure || mapLayer || pcScreen) && !q.passage);

  useEffect(() => {
    if (autoFocus && q.type === 'input' && !locked) inputRef.current?.focus();
  }, [autoFocus, q.id, q.type, locked]);

  // Vừa bấm Kiểm tra → tự cuộn tới ô đúng/sai, bé không phải kéo chuột (trang Kết quả hiện sẵn nên không cuộn)
  const feedbackRef = useRef<HTMLDivElement>(null);
  const hadFeedback = useRef(showFeedback);
  useEffect(() => {
    if (showFeedback && !hadFeedback.current) feedbackRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    hadFeedback.current = showFeedback;
  }, [showFeedback]);

  const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-xl bg-slate-800 px-3 py-1 font-display text-base font-bold text-white">Câu {index + 1}</span>
        {topic && (
          <span className={`chip ${topic.accent}`}>
            {topic.emoji} {topic.name}
          </span>
        )}
        <span className="chip bg-amber-50 text-amber-700">⭐ {questionPoints(q).toLocaleString('vi-VN')} điểm</span>
      </div>

      {/* Bài đọc TV: màn hình rộng đặt cạnh câu hỏi → câu hỏi và ô trả lời luôn ở trên, không bị bài đọc đẩy xuống */}
      <div className={q.passage ? 'lg:grid lg:grid-cols-2 lg:items-start lg:gap-6' : ''}>
        {q.passage && <PassageBox id={q.passage} clue={q.clue} showFeedback={showFeedback} />}

        <div>
          {/* Câu có hình: màn hình rộng đặt hình bên phải → ô trả lời nằm ngay dưới đề bài */}
          <div className={sideFigure ? 'grid md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:grid-rows-[auto_1fr] md:gap-x-6' : ''}>
            <p className="whitespace-pre-line text-xl font-medium leading-relaxed text-slate-800 md:col-start-1">{q.prompt}</p>
            {/* Câu nghe (Tiếng Anh): máy đọc khi bé bấm – chữ chỉ hiện trong lời giải */}
            {q.audio && <SpeakButton text={q.audio} big className="mt-3 md:col-start-1" />}
            {/* Câu Tiếng Anh khác: cho phép bấm nghe câu đề bài */}
            {!q.audio && enPrompt && <SpeakButton text={enPrompt} big className="mt-3 md:col-start-1" />}

            {figure && <Figure svg={figure} className={sideFigure ? 'md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0' : ''} />}
            {/* Câu bản đồ: bấm vào vùng = chọn phương án cùng tên */}
            {q.type === 'mc' && mapLayer && (
              <div className="mx-auto mt-4 w-full max-w-sm overflow-hidden rounded-2xl border-2 border-slate-100 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:self-start">
                <VnMap
                  layer={mapLayer}
                  quiz={{ options: q.options, value, answer: q.answer, showFeedback, locked, onPick: (i) => onChange?.(String(i)) }}
                />
              </div>
            )}

            {/* Câu màn hình máy tính (Tin học): bấm vào nút = chọn phương án cùng tên */}
            {q.type === 'mc' && pcScreen && (
              <PcScreen
                screen={pcScreen}
                quiz={{ options: q.options, value, answer: q.answer, showFeedback, locked, onPick: (i) => onChange?.(String(i)) }}
                className="mx-auto mt-4 w-full max-w-sm md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:self-start"
              />
            )}

            <div className="md:col-start-1">
              {q.type === 'mc' && (
                <div className={`mt-5 grid gap-3 ${q.options.length === 2 ? 'grid-cols-2' : q.passage ? 'sm:grid-cols-2 lg:grid-cols-1' : 'sm:grid-cols-2'}`}>
                  {q.options.map((opt, i) => {
                    const selected = value === String(i);
                    let cls = 'border-slate-200 bg-white hover:border-pink-300 hover:bg-pink-50';
                    if (selected) cls = 'border-pink-400 bg-pink-50 ring-4 ring-pink-100';
                    if (showFeedback && i === q.answer) cls = 'border-emerald-400 bg-emerald-50 ring-4 ring-emerald-100';
                    else if (showFeedback && selected) cls = 'border-red-300 bg-red-50 ring-4 ring-red-100';
                    const isTa = q.topicId.startsWith('ta-');
  const enPrompt = isTa && !q.audio && q.topicId !== 'ta-trong-am' && q.topicId !== 'ta-nghe' ? speakablePrompt(q.prompt) : '';
  const correctText = showFeedback && isTa && (q.type === 'mc' || q.type === 'input' || q.type === 'order') ? correctAnswerText(q) : '';

  return (
                      <button
                        key={i}
                        type="button"
                        disabled={locked}
                        onClick={() => onChange?.(String(i))}
                        className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left text-lg font-medium text-slate-700 transition active:translate-y-0.5 disabled:cursor-default disabled:active:translate-y-0 ${cls}`}
                      >
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-display text-lg font-extrabold ${LETTER_STYLES[i % LETTER_STYLES.length]}`}>
                          {OPTION_LETTERS[i]}
                        </span>
                        <span>{opt}</span>
                        {showFeedback && i === q.answer && <span className="ml-auto text-xl">✅</span>}
                        {showFeedback && selected && i !== q.answer && <span className="ml-auto text-xl">❌</span>}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'input' && (
                <div className="mt-4">
                  <div className="flex items-center gap-3">
                    <input
                      ref={inputRef}
                      type="text"
                      inputMode="text"
                      autoComplete="off"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      disabled={locked}
                      value={value}
                      onChange={(e) => onChange?.(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') onEnter?.();
                      }}
                      placeholder="Nhập đáp án…"
                      className={`w-full max-w-sm rounded-2xl border-2 border-b-4 bg-white px-5 py-3.5 font-display text-3xl font-bold text-slate-800 outline-none transition placeholder:font-sans placeholder:text-lg placeholder:font-normal placeholder:text-slate-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 disabled:bg-slate-50 ${
                        showFeedback ? (correct ? 'border-emerald-400' : 'border-red-300') : 'border-slate-200'
                      }`}
                    />
                    {q.unit && <span className="font-display text-xl font-bold text-slate-600">{q.unit}</span>}
                  </div>
                  {!locked && (
                    <p className="mt-2 text-sm text-slate-400">
                      {topic?.subject === 'ta'
                        ? '✍️ Viết đúng chính tả tiếng Anh.'
                        : topic?.subject && topic.subject !== 'toan'
                          ? '✍️ Gõ đúng dấu thanh, ví dụ: chăm chỉ.'
                          : '✍️ Số thập phân dùng dấu phẩy, ví dụ 0,75. Phân số viết dạng 3/4.'}
                    </p>
                  )}
                </div>
              )}

              {q.type === 'order' && <OrderInput q={q} value={value} onChange={onChange} locked={locked} />}
              {q.type === 'match' && <MatchInput q={q} value={value} onChange={onChange} locked={locked} />}
              {q.type === 'self' && <SelfInput q={q} value={value} onChange={onChange} locked={locked} />}
            </div>
          </div>

          {showFeedback && (
            <div
              ref={feedbackRef}
              className={`mt-5 rounded-2xl border-2 p-4 animate-pop ${correct ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}
            >
              <p className={`font-display text-2xl font-extrabold ${correct ? 'text-emerald-600' : 'text-red-600'}`}>
                {q.type === 'self'
                  ? correct
                    ? '👍 Em tự đánh giá: làm đúng. Tốt lắm!'
                    : '💪 Em tự đánh giá: chưa đúng – đọc kĩ gợi ý nhé!'
                  : correct
                    ? praiseFor(q.id)
                    : '🤔 Chưa đúng rồi, xem cách giải nhé!'}
              </p>
              {!correct && q.type !== 'self' && (
                <p className="mt-1 text-slate-700">
                  Em trả lời: <b>{userAnswerText(q, value)}</b> · Đáp án đúng: <b className="text-emerald-700">{correctAnswerText(q)}</b>
                </p>
              )}
              <div className="mt-3 rounded-xl border-2 border-amber-200 bg-amber-50 p-3.5 text-slate-700">
                <p className="mb-1 font-display text-lg font-bold text-amber-700">💡 Hướng dẫn giải</p>
                <p className="whitespace-pre-line leading-relaxed">{q.explanation}</p>
                {isTa && q.topicId === 'ta-trong-am' && q.type === 'mc' && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-amber-200/70 pt-2">
                    <span className="text-xs font-bold text-amber-800">🔊 Nghe trọng âm từng từ:</span>
                    {q.options.map((opt) => (
                      <span key={opt} className="inline-flex items-center gap-1.5 rounded-xl bg-white px-2.5 py-1 text-sm font-bold text-slate-700">
                        <SpeakButton text={opt} />
                        {opt}
                      </span>
                    ))}
                  </div>
                )}
                {isTa && q.topicId !== 'ta-trong-am' && correctText && !['Đúng', 'Sai'].includes(correctText) && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-amber-200/70 pt-2">
                    <span className="text-xs font-bold text-amber-800">🔊 Nghe đáp án đúng:</span>
                    <SpeakButton text={correctText} big />
                  </div>
                )}
                {q.audio && q.audio.includes('.') && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-amber-200/70 pt-2">
                    <span className="text-xs font-bold text-amber-800">🔊 Nghe từng câu:</span>
                    {q.audio
                      .split(/(?<=[.!?])\s+/)
                      .filter(Boolean)
                      .map((sent, idx) => (
                        <SpeakButton key={idx} text={sent} />
                      ))}
                  </div>
                )}
                <p className="mt-2 text-xs text-slate-400">Nguồn: {q.source}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
