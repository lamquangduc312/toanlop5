import { Eye, EyeOff, Play, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { formatScore } from "../lib/grading";
import {
  buildWritingSession,
  PASS_SCORE,
  writingProgress,
} from "../lib/writing";
import {
  LEVEL_IDS,
  LEVELS,
  OUTLINES,
  PART_STYLE,
  PRACTICES,
  SAMPLE_LEVELS,
  SAMPLES,
  type Outline,
  type OutlineId,
  type Sample,
} from "../tv/doanVan";
import type { Attempt, QuizSession } from "../types";
import { PassageBox } from "./QuestionCard";
import { scoreLevel, TONES } from "./ScoreLevel";

interface Props {
  attempts: Attempt[];
  onStart: (session: QuizSession) => void;
}

/** Màu nút theo điểm cao nhất: đạt → xanh lá; đã làm chưa đạt → màu theo điểm; chưa làm → trắng (hoặc cam nếu là bước gợi ý tiếp theo) */
function levelBtnClass(score: number | undefined, isNext = false) {
  if (score != null && score >= PASS_SCORE)
    return "border-emerald-700 bg-emerald-500 text-white";
  if (score != null) return `${TONES[scoreLevel(score).tone].badge} text-white`;
  return isNext ? "btn-orange" : "btn-white";
}

/** ① Dàn ý: 5 ý theo thứ tự – nội dung cần có – mẫu câu; chế độ che để bé tự nhớ rồi mở từng ý */
function OutlineCard({ outline }: { outline: Outline }) {
  const [cover, setCover] = useState(false);
  const [shown, setShown] = useState<number[]>([]);
  const toggleCover = () => {
    setCover((c) => !c);
    setShown([]);
  };
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold text-slate-800">① Dàn ý</h2>
        <span className="chip bg-slate-800 px-3 py-1 font-display text-base text-white">
          {outline.chant}
        </span>
        <button
          onClick={toggleCover}
          className="btn btn-white ml-auto px-3 py-1.5 text-sm"
        >
          {cover ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}{" "}
          {cover ? "Hiện hết" : "Che để tự nhớ"}
        </button>
      </div>

      <div className="mt-4 hidden gap-4 px-4 text-xs font-bold uppercase tracking-wide text-slate-400 md:grid md:grid-cols-[15rem_1fr_1fr]">
        <span>Ý</span>
        <span>Nội dung cần có</span>
        <span>Mẫu câu</span>
      </div>
      <ol className="mt-2 space-y-3">
        {outline.parts.map((p, i) => {
          const hidden = cover && !shown.includes(i);
          const st = PART_STYLE[i];
          return (
            <li
              key={p.title}
              className={`grid gap-3 rounded-2xl border-2 p-4 md:grid-cols-[15rem_1fr_1fr] md:gap-4 ${st.chip}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-lg font-extrabold text-white ${st.dot}`}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold leading-tight">
                    {p.title}
                  </p>
                  <p className="text-xs font-semibold opacity-80">
                    {p.part} · {p.key}
                  </p>
                </div>
              </div>
              {hidden ? (
                <button
                  onClick={() => setShown((s) => [...s, i])}
                  className="rounded-xl border-2 border-dashed border-current bg-white/60 py-3 text-sm font-bold md:col-span-2"
                >
                  🤔 Ý này viết gì? Bấm để xem
                </button>
              ) : (
                <>
                  <ul className="list-disc space-y-1 pl-5 text-[15px] text-slate-700">
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="space-y-1.5 rounded-xl bg-white/80 p-3 text-[15px] italic text-slate-700">
                    {p.frames.map((fr) => (
                      <p key={fr}>✍️ {fr}</p>
                    ))}
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Bài em đã làm – chữa lỗi như cô giáo: `[[chữ sai|chữ sửa|lời chữa]]` */
function MarkedOriginal({ o }: { o: NonNullable<Sample["original"]> }) {
  const notes: string[] = [];
  const parts = o.text.split(/\[\[(.*?)\]\]/);
  const body = parts.map((x, i) => {
    if (i % 2 === 0) return <span key={i}>{x}</span>;
    const [wrong, right, note] = x.split("|");
    const n = note ? notes.push(note) : 0;
    return (
      <span key={i}>
        {wrong && (
          <del className="text-rose-600 decoration-rose-500 decoration-2">
            {wrong}
          </del>
        )}
        {right && (
          <ins className="mx-0.5 rounded bg-emerald-100 px-1 font-semibold text-emerald-800 no-underline">
            {right}
          </ins>
        )}
        {n > 0 && <sup className="ml-0.5 font-bold text-rose-600">{n}</sup>}
      </span>
    );
  });
  return (
    <div className="mt-3 space-y-3">
      <p className="text-sm font-semibold text-slate-500">
        Bài làm ngày {o.date} · <del className="text-rose-600">chữ sai</del>{" "}
        <ins className="rounded bg-emerald-100 px-1 text-emerald-800 no-underline">
          chữ sửa
        </ins>
      </p>
      <p className="text-[17px] leading-loose text-slate-700">{body}</p>
      <ol className="list-decimal space-y-1 rounded-2xl bg-rose-50 p-3 pl-8 text-sm text-rose-900">
        {notes.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ol>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-900">
          <p className="mb-1 font-bold">👍 Em đã làm tốt</p>
          <ul className="list-disc space-y-1 pl-5">
            {o.praise.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">
          <p className="mb-1 font-bold">🎯 Để đạt điểm tối đa</p>
          <ul className="list-disc space-y-1 pl-5">
            {o.improve.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** ② Bài văn mẫu: tô màu theo ý của dàn ý + 4 bước học bài mẫu */
function SampleCard({
  sample,
  best,
  onStart,
}: {
  sample: Sample;
  best: Record<number, number>;
  onStart: (s: QuizSession) => void;
}) {
  const [colored, setColored] = useState(true);
  const [view, setView] = useState<"model" | "original">("model");
  const outline = OUTLINES[sample.outline];
  const levels = LEVELS.filter(
    (l) =>
      ([...SAMPLE_LEVELS, 6] as number[]).includes(l.n) &&
      (LEVEL_IDS[sample.id]?.[l.n] ?? []).length > 0,
  );
  const next = levels.find((l) => (best[l.n] ?? 0) < PASS_SCORE)?.n;

  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-2xl font-bold text-slate-800">📄 {sample.title}</h3>
        <button
          onClick={() => setColored((c) => !c)}
          className="btn btn-white ml-auto px-3 py-1.5 text-sm"
        >
          {colored ? "⬜ Bỏ tô màu" : "🎨 Tô màu theo dàn ý"}
        </button>
      </div>

      {sample.original && (
        <div
          className="mt-3 flex w-full gap-1 rounded-2xl bg-slate-100 p-1 sm:w-auto"
          role="tablist"
          aria-label="Xem bài"
        >
          {(
            [
              ["model", "✅ Bài chuẩn theo dàn ý"],
              ["original", "✍️ Bài em làm – chữa lỗi"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={view === k}
              onClick={() => setView(k)}
              className={`flex-1 rounded-xl px-3 py-1.5 text-sm font-bold sm:flex-none ${view === k ? "bg-white text-slate-800 shadow" : "text-slate-500"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {view === "original" && sample.original && (
        <MarkedOriginal o={sample.original} />
      )}

      {view === "model" && colored && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {outline.parts.map((p, i) => (
            <span
              key={p.title}
              className={`chip border-2 ${PART_STYLE[i].chip}`}
            >
              {i + 1}. {p.title}
            </span>
          ))}
        </div>
      )}

      {view === "model" && (
        <p className="mt-3 text-[17px] leading-loose text-slate-700">
          {sample.sentences.map((x, i) => {
            const newChunk = i === 0 || sample.sentences[i - 1].f !== x.f;
            return (
              <span
                key={i}
                className={
                  colored
                    ? `rounded px-0.5 underline decoration-2 underline-offset-4 ${PART_STYLE[x.f].mark}`
                    : ""
                }
              >
                {colored && newChunk && (
                  <span
                    className={`mr-1 inline-grid h-6 w-6 place-items-center rounded-full align-middle font-display text-sm font-extrabold text-white no-underline ${PART_STYLE[x.f].dot}`}
                    aria-label={`Ý ${x.f + 1}: ${outline.parts[x.f].title}`}
                  >
                    {x.f + 1}
                  </span>
                )}
                {x.t}{" "}
              </span>
            );
          })}
        </p>
      )}

      {sample.passage && (
        <div className="mt-3">
          <PassageBox id={sample.passage} startClosed />
        </div>
      )}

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
              className={`btn px-3 py-2 text-sm ${levelBtnClass(score, isNext)}`}
              title={
                score != null
                  ? `Điểm cao nhất ${formatScore(score)}`
                  : "Chưa làm"
              }
            >
              {passed ? (
                "✅"
              ) : isNext ? (
                <Play className="h-4 w-4 fill-current" />
              ) : (
                l.emoji
              )}{" "}
              {l.name}
              {score != null && !passed && (
                <span className="opacity-80">· {formatScore(score)}</span>
              )}
            </button>
          );
        })}
      </div>
    </article>
  );
}

interface PracticeItem {
  key: string;
  level: number;
  emoji: string;
  title: string;
}

/** ③ Bài thực hành: viết theo mẫu câu về truyện khác + đọc truyện → lập dàn ý → viết */
function practicesOf(outlineId: OutlineId): PracticeItem[] {
  // Truyện đã có bài mẫu đầy đủ thì không hiện thêm thẻ "viết theo mẫu câu"; bậc 6 nằm ngay trong thẻ bài mẫu
  const fromSamples = SAMPLES.filter((s) => s.outline === outlineId).flatMap(
    (s) =>
      s.frameTask &&
      !SAMPLES.some((x) => s.frameTask?.story.startsWith(x.title)) &&
      (LEVEL_IDS[s.id]?.[4] ?? []).length
        ? [
            {
              key: s.id,
              level: 4,
              emoji: "📝",
              title: `Viết về “${s.frameTask.story}” theo mẫu câu`,
            },
          ]
        : [],
  );
  const own = PRACTICES.filter((p) => p.outline === outlineId).map((p) => ({
    key: `th-${p.id}`,
    level: 6,
    emoji: "📖",
    title: `Đọc “${p.title}” → lập dàn ý → viết`,
  }));
  return [...fromSamples, ...own];
}

export default function WritingStudio({ attempts, onStart }: Props) {
  const [outlineId, setOutlineId] = useState<OutlineId>("cam-xuc");
  const progress = useMemo(() => writingProgress(attempts), [attempts]);
  const outline = OUTLINES[outlineId];
  const samples = SAMPLES.filter((s) => s.outline === outlineId && !s.priority);
  const mine = SAMPLES.filter((s) => s.priority);
  const practices = practicesOf(outlineId);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">
          ✍️ Viết đoạn văn
        </h1>
      </div>

      {mine.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">
            ⭐ Ôn trước – bài em đã làm
          </h2>
          {mine.map((s) => (
            <div key={s.id}>
              <p className="mb-1 text-sm font-semibold text-slate-500">
                {OUTLINES[s.outline].name} · {OUTLINES[s.outline].chant}
              </p>
              <SampleCard
                sample={s}
                best={progress[s.id] ?? {}}
                onStart={onStart}
              />
            </div>
          ))}
        </div>
      )}

      <div
        className="flex w-full flex-wrap gap-2 rounded-2xl bg-slate-100 p-1 sm:w-auto"
        role="tablist"
        aria-label="Dạng đoạn văn"
      >
        {(Object.values(OUTLINES) as Outline[]).map((o) => (
          <button
            key={o.id}
            role="tab"
            aria-selected={o.id === outlineId}
            onClick={() => setOutlineId(o.id)}
            className={`flex-1 rounded-xl border-b-4 px-3 py-2 font-display text-base font-bold transition sm:flex-none ${
              o.id === outlineId
                ? "border-orange-700 bg-orange-500 text-white"
                : "border-transparent text-slate-500 hover:bg-white"
            }`}
          >
            {o.name}
          </button>
        ))}
      </div>

      <OutlineCard key={outlineId} outline={outline} />

      {samples.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">② Bài văn mẫu</h2>
          {samples.map((s) => (
            <SampleCard
              key={s.id}
              sample={s}
              best={progress[s.id] ?? {}}
              onStart={onStart}
            />
          ))}
        </div>
      )}

      {practices.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">③ Bài thực hành</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {practices.map((p) => {
              const score = progress[p.key]?.[p.level];
              const tone =
                score != null
                  ? TONES[score >= PASS_SCORE ? "good" : scoreLevel(score).tone]
                  : TONES.none;
              return (
                <article
                  key={`${p.key}-${p.level}`}
                  className={`flex flex-col rounded-3xl border-2 p-4 ${tone.card}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl" aria-hidden>
                      {p.emoji}
                    </span>
                    <h3 className="min-w-0 flex-1 text-lg font-bold leading-snug text-slate-800">
                      {p.title}
                    </h3>
                    {score != null && (
                      <span
                        className={`shrink-0 rounded-2xl border-b-4 px-2.5 py-1 font-display text-xl font-extrabold leading-none text-white ${tone.badge}`}
                      >
                        {formatScore(score)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onStart(buildWritingSession(p.key, p.level))}
                    className={`btn mt-4 ${levelBtnClass(score)}`}
                  >
                    {score != null ? (
                      <RotateCcw className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 fill-current" />
                    )}{" "}
                    {score != null ? "Làm lại" : "Bắt đầu"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
