import { Eye, EyeOff, Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatScore } from '../lib/grading';
import { buildWarmupSession, buildWritingSession, PASS_SCORE, writingProgress } from '../lib/writing';
import { FINGER_STYLE, LEVEL_IDS, LEVELS, OUTLINES, SAMPLES, type Outline, type OutlineId, type Sample } from '../tv/doanVan';
import type { Attempt, QuizSession } from '../types';
import { scoreLevel, TONES } from './ScoreLevel';

interface Props {
  attempts: Attempt[];
  onStart: (session: QuizSession) => void;
}

/** Thẻ "Bàn tay đoạn văn": 5 ngón = 5 ý; chế độ che để bé tự nhớ rồi lật từng ngón */
function HandCard({ outline }: { outline: Outline }) {
  const [cover, setCover] = useState(false);
  const [shown, setShown] = useState<number[]>([]);
  const toggleCover = () => {
    setCover((c) => !c);
    setShown([]);
  };
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold text-slate-800">🖐️ Bàn tay đoạn văn</h2>
        <span className="chip bg-slate-800 px-3 py-1 font-display text-base text-white">{outline.chant}</span>
        <button onClick={toggleCover} className="btn btn-white ml-auto px-3 py-1.5 text-sm">
          {cover ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />} {cover ? 'Hiện hết' : 'Che để tự nhớ'}
        </button>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {outline.fingers.map((f, i) => {
          const hidden = cover && !shown.includes(i);
          const st = FINGER_STYLE[i];
          return (
            <div key={f.key} className={`flex flex-col rounded-2xl border-2 p-3 ${st.chip}`}>
              <div className="flex items-center gap-2">
                <span className="text-3xl" aria-hidden>
                  {f.emoji}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-extrabold leading-none">{f.key}</p>
                  <p className="text-xs font-semibold opacity-80">
                    {f.finger} · {f.part}
                  </p>
                </div>
              </div>
              {hidden ? (
                <button onClick={() => setShown((s) => [...s, i])} className="mt-3 rounded-xl border-2 border-dashed border-current bg-white/60 py-3 text-sm font-bold">
                  🤔 Ngón này viết gì? Bấm để xem
                </button>
              ) : (
                <div className="mt-2 space-y-2 text-sm text-slate-700">
                  <ul className="list-disc space-y-1 pl-4">
                    {f.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="rounded-xl bg-white/70 p-2 text-[13px] italic text-slate-600">
                    {f.frames.map((fr) => (
                      <p key={fr}>✍️ {fr}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Bài mẫu tô màu theo ngón + 6 bậc luyện */
function SampleCard({ sample, best, onStart }: { sample: Sample; best: Record<number, number>; onStart: (s: QuizSession) => void }) {
  const [colored, setColored] = useState(true);
  const outline = OUTLINES[sample.outline];
  const levels = LEVELS.filter((l) => (LEVEL_IDS[sample.id]?.[l.n] ?? []).length > 0);
  const next = levels.find((l) => (best[l.n] ?? 0) < PASS_SCORE)?.n;

  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-2xl font-bold text-slate-800">📄 {sample.title}</h3>
        <button onClick={() => setColored((c) => !c)} className="btn btn-white ml-auto px-3 py-1.5 text-sm">
          {colored ? '⬜ Bỏ tô màu' : '🎨 Tô màu theo ngón'}
        </button>
      </div>

      <p className="mt-3 text-[17px] leading-loose text-slate-700">
        {sample.sentences.map((x, i) => {
          const newChunk = i === 0 || sample.sentences[i - 1].f !== x.f;
          return (
            <span key={i} className={colored ? `rounded px-0.5 underline decoration-2 underline-offset-4 ${FINGER_STYLE[x.f].mark}` : ''}>
              {colored && newChunk && <span className="mr-1 text-xl no-underline" aria-label={outline.fingers[x.f].key}>{outline.fingers[x.f].emoji}</span>}
              {x.t}{' '}
            </span>
          );
        })}
      </p>

      {sample.missing.length > 0 && (
        <ul className="mt-3 space-y-1 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">
          {sample.missing.map((m) => (
            <li key={m}>⚠️ {m}</li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {levels.map((l) => {
          const score = best[l.n];
          const passed = (score ?? 0) >= PASS_SCORE;
          const isNext = l.n === next;
          return (
            <button
              key={l.n}
              onClick={() => onStart(buildWritingSession(sample.id, l.n))}
              className={`btn px-3 py-2 text-sm ${
                passed
                  ? 'border-emerald-700 bg-emerald-500 text-white'
                  : score != null
                    ? `${TONES[scoreLevel(score).tone].badge} text-white` // đã làm chưa đạt → màu theo điểm
                    : isNext
                      ? 'btn-orange'
                      : 'btn-white'
              }`}
              title={score != null ? `Điểm cao nhất ${formatScore(score)}` : 'Chưa làm'}
            >
              {passed ? '✅' : isNext ? <Play className="h-4 w-4 fill-current" /> : l.emoji} {l.n === 6 ? l.name : `Bậc ${l.n}: ${l.name}`}
              {score != null && !passed && <span className="opacity-80">· {formatScore(score)}</span>}
            </button>
          );
        })}
      </div>
    </article>
  );
}

export default function WritingStudio({ attempts, onStart }: Props) {
  const [outlineId, setOutlineId] = useState<OutlineId>('cam-xuc');
  const progress = useMemo(() => writingProgress(attempts), [attempts]);
  const outline = OUTLINES[outlineId];
  const samples = SAMPLES.filter((s) => s.outline === outlineId);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">✍️ Viết đoạn văn</h1>
        <button onClick={() => onStart(buildWarmupSession())} className="btn btn-white px-3 py-2 text-base">
          🖐️ Khởi động dàn ý
        </button>
      </div>

      <div className="flex w-full flex-wrap gap-2 rounded-2xl bg-slate-100 p-1 sm:w-auto" role="tablist" aria-label="Dạng đoạn văn">
        {(Object.values(OUTLINES) as Outline[]).map((o) => (
          <button
            key={o.id}
            role="tab"
            aria-selected={o.id === outlineId}
            onClick={() => setOutlineId(o.id)}
            className={`flex-1 rounded-xl border-b-4 px-3 py-2 font-display text-base font-bold transition sm:flex-none ${
              o.id === outlineId ? 'border-orange-700 bg-orange-500 text-white' : 'border-transparent text-slate-500 hover:bg-white'
            }`}
          >
            {o.name}
          </button>
        ))}
      </div>

      <HandCard key={outlineId} outline={outline} />

      {samples.map((s) => (
        <SampleCard key={s.id} sample={s} best={progress[s.id] ?? {}} onStart={onStart} />
      ))}
    </section>
  );
}
