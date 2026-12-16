import { ChevronLeft, ChevronRight, Send, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { buildAttempt, isAnswered } from '../lib/grading';
import { hasHint } from '../lib/hints';
import { subjectOfTopic } from '../mockData';
import { playReminder, playStart, playTimeUp } from '../lib/sound';
import { SUBJECTS } from '../subjects';
import { useNudge } from './Nudge';
import { optionKey, typingTarget } from './keys';
import type { Attempt, QuizSession } from '../types';
import FullscreenButton from './FullscreenButton';
import HintPanel from './HintPanel';
import QuestionCard from './QuestionCard';
import Timer from './Timer';

interface Props {
  session: QuizSession;
  fullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onFinish: (attempt: Attempt) => void;
  onExit: () => void;
}

/** Chế độ làm cả đề: đếm ngược, làm tự do theo thứ tự bất kì, chỉ chấm khi nộp bài / hết giờ */
export default function ExamRunner({ session, fullscreen = false, onToggleFullscreen, onFinish, onExit }: Props) {
  const totalSec = session.timeLimitSec ?? 40 * 60;
  const startedAt = useRef(Date.now());
  const deadline = useRef(startedAt.current + totalSec * 1000);
  const submitted = useRef(false);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(totalSec);
  const [confirm, setConfirm] = useState<null | 'submit' | 'exit'>(null);
  /** 💡 Gợi ý cho câu lời văn (mọi đề, kể cả Đề mô phỏng cuối kì I) */
  const [showHint, setShowHint] = useState(false);
  const nudge = useNudge();
  const showNudge = nudge.show;

  /**
   * Mốc nhắc giờ (giây còn lại): nửa thời gian (đề từ 20 phút), còn 10 phút, 5 phút, 1 phút.
   * Đề 40 phút → nhắc ở 20′, 10′, 5′, 1′; đề 30 phút → 15′, 10′, 5′, 1′.
   */
  const marks = useRef(
    [
      totalSec >= 20 * 60 ? { at: Math.floor(totalSec / 2), level: 1 as const } : null,
      totalSec > 15 * 60 && Math.floor(totalSec / 2) !== 600 ? { at: 600, level: 2 as const } : null,
      totalSec > 6 * 60 ? { at: 300, level: 3 as const } : null,
      totalSec > 2 * 60 ? { at: 60, level: 4 as const } : null,
    ].filter((m): m is { at: number; level: 1 | 2 | 3 | 4 } => m !== null),
  );
  const fired = useRef(new Set<number>());

  // Báo bắt đầu (một lần – StrictMode chạy effect 2 lần nhưng giữ nguyên ref)
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    playStart();
    showNudge({ emoji: '🚀', text: `Bắt đầu! Em có ${Math.round(totalSec / 60)} phút – đọc kĩ đề nhé!` });
  }, [showNudge, totalSec]);

  const remind = useCallback(
    (left: number) => {
      for (const m of marks.current) {
        if (left > m.at || fired.current.has(m.at)) continue;
        fired.current.add(m.at);
        const done = session.questions.filter((x) => isAnswered(x, answersRef.current[x.id])).length;
        const rest = session.questions.length - done;
        playReminder(m.level);
        if (m.level === 1) showNudge({ emoji: '⏳', text: `Đã hết nửa thời gian – em làm được ${done}/${session.questions.length} câu rồi!` });
        if (m.level === 2) showNudge({ emoji: '🕙', text: rest > 0 ? `Còn 10 phút – còn ${rest} câu chưa làm, cố lên!` : 'Còn 10 phút – em làm hết rồi, dò lại bài nhé!', tone: 'warn' });
        if (m.level === 3) showNudge({ emoji: '⏰', text: rest > 0 ? `Còn 5 phút! Làm nốt ${rest} câu nhé.` : 'Còn 5 phút – dò lại từng câu thật kĩ!', tone: 'warn' });
        if (m.level === 4) showNudge({ emoji: '🔔', text: rest > 0 ? `Còn 1 phút! Đừng để trống ${rest} câu nào.` : 'Còn 1 phút – chuẩn bị nộp bài!', tone: 'warn' });
        break;
      }
    },
    [session.questions, showNudge],
  );

  const submit = useCallback(
    (timedOut: boolean) => {
      if (submitted.current) return;
      submitted.current = true;
      const duration = Math.min(totalSec, Math.round((Date.now() - startedAt.current) / 1000));
      onFinish(buildAttempt(session, answersRef.current, duration, timedOut));
    },
    [onFinish, session, totalSec],
  );

  // Tính thời gian còn lại theo mốc deadline (không bị lệch khi tab chạy nền)
  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, Math.round((deadline.current - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        if (!submitted.current) playTimeUp();
        submit(true);
      } else remind(left);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [submit, remind]);

  // Cảnh báo khi lỡ tải lại / đóng tab giữa giờ thi
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (!submitted.current) e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, []);

  const q = session.questions[index];
  const answeredCount = session.questions.filter((x) => isAnswered(x, answers[x.id])).length;
  const submitHint = SUBJECTS[subjectOfTopic(session.questions[0]?.topicId ?? 'tinh-toan')].submitHint;
  const unanswered = session.questions.length - answeredCount;

  const last = session.questions.length - 1;
  /** Đề có bài đọc → khung rộng để bài đọc nằm cạnh câu hỏi */
  const wide = session.questions.some((x) => x.passage);
  const go = (i: number) => setIndex(Math.max(0, Math.min(last, i)));
  const hintOn = hasHint(q);

  // Sang câu khác → gợi ý đóng lại (bé tự đọc đề trước)
  useEffect(() => setShowHint(false), [index]);

  // Sang câu khác → về đầu trang để thấy ngay đề bài
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) firstRender.current = false;
    else window.scrollTo({ top: 0 });
  }, [index]);

  // Phím tắt: ← → / Enter = chuyển câu, 1–4 hoặc A–D = chọn đáp án
  const onKey = useRef<(e: KeyboardEvent) => void>();
  onKey.current = (e) => {
    if (e.key === 'Escape' && showHint) {
      setShowHint(false);
      return;
    }
    if (e.key === 'Escape' && fullscreen && onToggleFullscreen && !confirm) {
      onToggleFullscreen();
      return;
    }
    if (confirm || e.repeat || e.ctrlKey || e.metaKey || e.altKey || typingTarget(e.target)) return;
    if (e.key.toLowerCase() === 'f' && onToggleFullscreen) {
      e.preventDefault();
      onToggleFullscreen();
    } else if (e.key.toLowerCase() === 'g' && hintOn) {
      e.preventDefault();
      setShowHint((v) => !v);
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    } else if (q.type === 'mc') {
      const i = optionKey(e.key, q.options.length);
      if (i >= 0) setAnswers((a) => ({ ...a, [q.id]: String(i) }));
    }
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => onKey.current?.(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <section className={`mx-auto space-y-4 transition-[max-width] duration-200 ${fullscreen ? 'max-w-6xl xl:max-w-7xl' : wide ? 'max-w-5xl xl:max-w-6xl' : 'max-w-4xl xl:max-w-5xl'}`}>
      {nudge.node}
      {/* Thanh trên cùng, dính dưới đầu trang: giờ + chuyển câu + nộp bài luôn ở trên, không phải kéo xuống */}
      <div className="card sticky top-[var(--header-h)] z-10 flex flex-wrap items-center gap-2 p-3 sm:gap-3">
        <button onClick={() => setConfirm('exit')} className="btn btn-white p-2" title="Thoát" aria-label="Thoát bài thi">
          <X className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-xl font-bold leading-tight text-slate-800">{session.title}</p>
          <p className="text-sm text-slate-500">
            ✏️ Đã làm <b className="text-pink-600">{answeredCount}</b>/{session.questions.length} câu
          </p>
        </div>
        {hintOn && (
          <button onClick={() => setShowHint((v) => !v)} className={`btn shrink-0 px-3 py-2 text-base ${showHint ? 'border-amber-500 bg-amber-100 text-amber-800' : 'btn-white'}`} title="Gợi ý cách làm + bài mẫu (phím G)" aria-pressed={showHint}>
            💡 <span className="hidden md:inline">Gợi ý</span>
          </button>
        )}
        {onToggleFullscreen && <FullscreenButton fullscreen={fullscreen} onToggle={onToggleFullscreen} />}
        <Timer remainingSec={remaining} totalSec={totalSec} />
        <div className="order-last flex w-full items-center gap-2 sm:order-none sm:w-auto">
          <button onClick={() => go(index - 1)} disabled={index === 0} className="btn btn-white px-3" title="Câu trước (←)" aria-label="Câu trước">
            <ChevronLeft className="h-5 w-5" /> <span className="hidden xl:inline">Câu trước</span>
          </button>
          <span className="flex-1 text-center font-display text-lg font-bold text-slate-500 sm:flex-none">
            {index + 1}/{session.questions.length}
          </span>
          <button onClick={() => go(index + 1)} disabled={index === last} className="btn btn-indigo whitespace-nowrap px-3" title="Câu sau (→)" aria-label="Câu sau">
            <span className="sm:hidden xl:inline">Câu sau</span> <ChevronRight className="h-5 w-5" />
          </button>
          <button onClick={() => setConfirm('submit')} className="btn btn-pink whitespace-nowrap px-3 sm:px-5">
            <Send className="h-5 w-5" /> Nộp bài
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {session.questions.map((x, i) => {
          const done = isAnswered(x, answers[x.id]);
          return (
            <button
              key={x.id}
              onClick={() => go(i)}
              aria-label={`Câu ${i + 1}${done ? ' – đã làm' : ''}`}
              className={`h-11 w-11 rounded-xl border-2 border-b-4 font-display text-lg font-bold transition active:translate-y-0.5 ${
                i === index
                  ? 'border-indigo-700 bg-indigo-500 text-white'
                  : done
                    ? 'border-pink-300 bg-pink-100 text-pink-700'
                    : 'border-slate-200 bg-white text-slate-500'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <QuestionCard
        key={q.id}
        question={q}
        index={index}
        value={answers[q.id] ?? ''}
        onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
        onEnter={() => go(index + 1)}
        autoFocus
      />

      {showHint && hintOn && <HintPanel key={`hint-${q.id}`} question={q} session={session.questions} onClose={() => setShowHint(false)} />}

      {confirm && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-slate-900/40 p-4">
          <div className="card w-full max-w-sm p-6 text-center animate-pop">
            <p className="text-5xl" aria-hidden>
              {confirm === 'submit' ? (unanswered > 0 ? '🧐' : '📮') : '🚪'}
            </p>
            <p className="mt-2 font-display text-2xl font-extrabold text-slate-800">{confirm === 'submit' ? 'Nộp bài nhé?' : 'Thoát bài thi?'}</p>
            <p className="mt-2 text-slate-600">
              {confirm === 'submit'
                ? unanswered > 0
                  ? `Em còn ${unanswered} câu chưa làm. ${submitHint}`
                  : `Em đã làm hết các câu. ${submitHint}`
                : 'Bài làm sẽ không được chấm và không được lưu.'}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button onClick={() => setConfirm(null)} className="btn btn-white">
                Làm tiếp
              </button>
              <button
                onClick={() => {
                  if (confirm === 'submit') submit(false);
                  else {
                    submitted.current = true;
                    onExit();
                  }
                }}
                className={`btn ${confirm === 'submit' ? 'btn-pink' : 'border-slate-900 bg-slate-700 text-white hover:bg-slate-600'}`}
              >
                {confirm === 'submit' ? 'Nộp bài' : 'Thoát'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
