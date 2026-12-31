import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CLOZE_IDS, cardsOf, lineParts, plainLine, type MemoCard } from '../kh/deCuong';
import SpeakButton from './SpeakButton';
import { speakable } from '../lib/speech';
import { buildDueSession, buildMemoSession, cardLevels, focusScope, type CardLevel } from '../lib/memo';
import { buildTopicSession } from '../lib/session';
import { LS_MAP_COUNT } from '../lichSuDiaLy';
import { MapExplorer } from './VnMap';
import PcScreen from './PcScreen';
import TaShadowingStudio from './TaShadowingStudio';
import TaVocabStudio, { type Scope } from './TaVocabStudio';
import { countVocab } from '../lib/taVocab';
import type { Vocab } from '../lib/useVocab';
import WordPractice from './WordPractice';
import { topicsOf } from '../mockData';
import type { Attempt, QuizSession, Subject } from '../types';
import { TONES, type Tone } from './ScoreLevel';

interface Props {
  subject: Subject;
  attempts: Attempt[];
  needReviewIds?: string[];
  onStart: (session: QuizSession) => void;
  /** Lịch ôn từ vựng (Tiếng Anh) */
  vocab: Vocab;
  vocabScope?: Scope;
}

const LEVEL: Record<CardLevel, { label: string; tone: Tone }> = {
  good: { label: '✅ Đã thuộc', tone: 'good' },
  ok: { label: '📘 Đang học', tone: 'ok' },
  weak: { label: '🔁 Chưa thuộc', tone: 'bad' },
  none: { label: 'Chưa học', tone: 'none' },
};

interface CardViewProps {
  card: MemoCard;
  level: CardLevel;
  cover: boolean;
  onStart: Props['onStart'];
  /** Thẻ từ vựng: số từ đã vững + mở Flashcard của Unit */
  words?: { mastered: number; total: number; open: () => void };
}

function CardView({ card, level, cover, onStart, words }: CardViewProps) {
  const [open, setOpen] = useState(false);
  const hidden = cover && !open;
  const tone = TONES[LEVEL[level].tone];
  const clozeCount = CLOZE_IDS[card.id]?.length ?? 0;
  return (
    <article className={`flex flex-col rounded-3xl border-2 p-4 ${tone.card}`}>
      <div className="flex items-start gap-2">
        <span className={`chip shrink-0 border-b-2 text-white ${tone.badge}`}>{card.label}</span>
        <p className="font-display text-lg font-bold leading-snug text-slate-800">{card.q}</p>
        {card.sayQ && <SpeakButton text={card.q} className="-my-1" />}
        {card.focus && <span className="chip ml-auto shrink-0 bg-yellow-300 text-yellow-900">⭐ Cô dặn</span>}
      </div>

      {/* Hình minh hoạ: màn hình giả (khi che đáp án thì bỏ số thứ tự) hoặc dãy biểu tượng */}
      {card.screen && <PcScreen screen={card.screen.id} marks={hidden ? undefined : card.screen.marks} className="mt-3" />}
      {card.icons && !hidden && (
        <div className="mt-3 flex flex-wrap gap-2">
          {card.icons.map(([icon, text], i) => (
            <span key={i} className="flex min-w-[4.5rem] flex-col items-center rounded-2xl border-2 border-white bg-white/80 px-2 py-1.5 text-center">
              <span className="text-3xl leading-tight" aria-hidden>
                {icon}
              </span>
              {text && <span className="text-xs font-bold text-slate-600">{text}</span>}
            </span>
          ))}
        </div>
      )}

      {hidden ? (
        <button
          onClick={() => setOpen(true)}
          className="mt-3 rounded-xl border-2 border-dashed border-slate-300 bg-white/70 py-4 text-sm font-bold text-slate-500"
        >
          🤔 Nhớ ra chưa? Bấm để xem
        </button>
      ) : (
        <ul className="mt-3 space-y-1.5 text-[16px] leading-relaxed text-slate-700">
          {card.lines.map((line) => (
            <li key={line} className={`flex gap-2 ${card.say ? 'items-center' : ''}`}>
              {/* Tiếng Anh: 🔊 đọc từ (thẻ từ vựng) hoặc cả câu */}
              {card.say && <SpeakButton text={card.say === 'keys' ? lineParts(line).filter((p) => p.key).map((p) => p.text).join(', ') : speakable(plainLine(line))} />}
              {/* Dòng đã có biểu tượng đầu (✅ ❌ 🛡️ 💡) thì không thêm chấm */}
              {!card.say && /^[\p{L}\d(]/u.test(line.replace(/^\[/, '')) && (
                <span className="text-slate-400" aria-hidden>
                  •
                </span>
              )}
              <span>
                {lineParts(line).map((p, i) =>
                  p.key ? (
                    <b key={i} className="rounded bg-yellow-200/80 px-1 text-slate-900">
                      {p.text}
                    </b>
                  ) : (
                    <span key={i}>{p.text}</span>
                  ),
                )}
              </span>
            </li>
          ))}
        </ul>
      )}

      {card.tip && <p className="mt-3 w-fit rounded-xl bg-slate-800 px-3 py-1 font-display text-sm font-bold text-white">💡 {card.tip}</p>}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
        {clozeCount > 0 && (
          <button onClick={() => onStart(buildMemoSession(card.id, 'k'))} className="btn btn-white px-3 py-1.5 text-sm">
            ✏️ Điền {clozeCount}
          </button>
        )}
        <button onClick={() => onStart(buildMemoSession(card.id, 'f'))} className="btn btn-white px-3 py-1.5 text-sm">
          🧠 Tự nhớ
        </button>
        {words && (
          <button type="button" onClick={words.open} className="btn btn-white px-3 py-1.5 text-sm">
            🃏 Vững {words.mastered}/{words.total}
          </button>
        )}
        <span className={`ml-auto text-xs font-bold ${tone.text}`}>{level !== 'none' && LEVEL[level].label}</span>
      </div>
    </article>
  );
}

/** Tab "🧠 Học thuộc" (Khoa học, Công nghệ, Lịch sử và Địa lí): thẻ đề cương – đọc (từ khoá tô vàng) → điền từ khoá → tự nhớ */
export default function MemorizeStudio({ subject, attempts, needReviewIds = [], onStart, vocab, vocabScope = 'today' }: Props) {
  const [scope, setScope] = useState<{ value: Scope; n: number }>({ value: vocabScope, n: 0 });
  const vocabRef = useRef<HTMLDivElement>(null);
  const openUnit = (unit: number) => {
    setScope((s) => ({ value: unit, n: s.n + 1 }));
  };
  // Mở Unit từ thẻ → lên khung Flashcard
  useEffect(() => {
    if (scope.n > 0) vocabRef.current?.scrollIntoView({ block: 'start' });
  }, [scope.n]);
  const wordsOf = (c: MemoCard) => {
    if (!c.id.startsWith('ta-u')) return undefined;
    const unit = Number(c.id.slice(4));
    return { ...countVocab(vocab.store, unit), open: () => openUnit(unit) };
  };
  const CARDS = useMemo(() => cardsOf(subject), [subject]);
  const [cover, setCover] = useState(false);
  const levels = useMemo(() => cardLevels(attempts), [attempts]);
  const count = (lv: CardLevel) => CARDS.filter((c) => levels[c.id] === lv).length;
  const due = count('weak');
  const focusCards = CARDS.filter((c) => c.focus);

  return (
    <div className="space-y-6">
      <div className="card flex flex-wrap items-center gap-2 p-4">
        <h2 className="font-display text-2xl font-extrabold text-slate-800">🧠 Đề cương CK1</h2>
        <span className="chip bg-emerald-100 font-display text-base text-emerald-700">
          Đã thuộc {count('good')}/{CARDS.length}
        </span>
        <div className="flex w-full flex-nowrap gap-1.5 overflow-x-auto pb-0.5 text-xs sm:w-auto sm:flex-wrap [&>*]:shrink-0">
          {(['good', 'ok', 'weak', 'none'] as const).map((lv) => (
            <span key={lv} className={`chip border-2 ${TONES[LEVEL[lv].tone].card} ${TONES[LEVEL[lv].tone].text}`}>
              {LEVEL[lv].label}
            </span>
          ))}
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:ml-auto sm:w-auto">
          {focusCards.length > 0 && (
            <button onClick={() => onStart(buildMemoSession(focusScope(subject), 'k'))} className="btn flex-1 border-yellow-500 bg-yellow-300 text-yellow-950 hover:bg-yellow-200 sm:flex-none">
              ⭐ Cô dặn · {focusCards.filter((c) => levels[c.id] === 'good').length}/{focusCards.length}
            </button>
          )}
          {due > 0 && (
            <button onClick={() => onStart(buildDueSession(levels, subject))} className="btn btn-orange flex-1 sm:flex-none">
              🔁 Ôn {due} thẻ chưa thuộc
            </button>
          )}
          <button onClick={() => setCover((c) => !c)} className="btn btn-white flex-1 sm:flex-none">
            {cover ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />} {cover ? 'Hiện đáp án' : 'Che đáp án'}
          </button>
        </div>
      </div>

      {subject === 'ls' && <MapExplorer count={LS_MAP_COUNT} onPractice={() => onStart(buildTopicSession('ls-ban-do', []))} />}
      {subject === 'ta' && (
        <div className="space-y-4">
          <div ref={vocabRef} className="scroll-mt-[calc(var(--header-h,8rem)+0.5rem)]">
            <TaVocabStudio key={`${vocab.childId}:${scope.n}`} needReviewIds={needReviewIds} vocab={vocab} initialScope={scope.value} />
          </div>
          <TaShadowingStudio />
        </div>
      )}

      {topicsOf(subject).map((t) => {
        // Câu cô dặn (⭐) lên đầu chủ đề
        const cards = CARDS.filter((c) => c.topicId === t.id).sort((a, b) => Number(!!b.focus) - Number(!!a.focus));
        if (!cards.length) return null; // chủ đề không có thẻ (vd 🗺️ Bản đồ) – luyện ở khung riêng
        const cloze = cards.reduce((n, c) => n + (CLOZE_IDS[c.id]?.length ?? 0), 0);
        return (
          <section key={t.id} className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={`font-display text-2xl font-extrabold ${t.text}`}>
                {t.emoji} {t.name}
              </h3>
              <span className="chip bg-white text-slate-500">
                {cards.filter((c) => levels[c.id] === 'good').length}/{cards.length} thẻ
              </span>
              <div className="flex w-full gap-2 sm:ml-auto sm:w-auto">
                <button onClick={() => onStart(buildMemoSession(t.id, 'k'))} className={`btn flex-1 whitespace-nowrap px-2 py-1.5 text-sm sm:flex-none sm:px-3 sm:text-base ${t.btn}`}>
                  ✏️ Điền từ khoá · {cloze}
                </button>
                <button onClick={() => onStart(buildMemoSession(t.id, 'f'))} className={`btn flex-1 whitespace-nowrap px-2 py-1.5 text-sm sm:flex-none sm:px-3 sm:text-base ${t.btn}`}>
                  🧠 Tự nhớ · {cards.length}
                </button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {cards.map((c) => (
                <CardView key={`${c.id}-${cover}`} card={c} level={levels[c.id]} cover={cover} onStart={onStart} words={wordsOf(c)} />
              ))}
            </div>
          </section>
        );
      })}

      {/* Thực hành Word ở cuối tab (phụ huynh 16/12/2026) */}
      {subject === 'th' && <WordPractice />}
    </div>
  );
}
