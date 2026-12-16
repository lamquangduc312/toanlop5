import { ArrowRight, CheckCheck, ChevronLeft, Flag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { subjectOfTopic, TOPICS } from '../mockData';
import { buildAttempt, isAnswered, isCorrect } from '../lib/grading';
import { FIX_PREFIX } from '../lib/session';
import { playCorrect, playStart, playStreak, playWrong } from '../lib/sound';
import type { Attempt, QuizSession } from '../types';
import { hasHint } from '../lib/hints';
import FormulaBook from './FormulaBook';
import FullscreenButton from './FullscreenButton';
import HintPanel from './HintPanel';
import { useNudge } from './Nudge';
import { optionKey, typingTarget } from './keys';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';

interface Props {
  session: QuizSession;
  fullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onFinish: (attempt: Attempt) => void;
  onExit: () => void;
}

/** Chế độ luyện chủ đề / ôn câu sai: làm từng câu, chấm ngay, xem hướng dẫn giải rồi sang câu tiếp */
export default function TopicPractice({ session, fullscreen = false, onToggleFullscreen, onFinish, onExit }: Props) {
  const startedAt = useRef(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const nudge = useNudge(3500);
  const showNudge = nudge.show;
  /** Cửa sổ nổi Sổ tay công thức (chỉ môn Toán) – xem xong đóng lại, bài đang làm giữ nguyên */
  const [showFormulas, setShowFormulas] = useState(false);
  /** Cửa sổ nổi 💡 Gợi ý (câu lời văn): cách làm + bài mẫu cùng dạng, khác câu đang làm */
  const [showHint, setShowHint] = useState(false);
  /** Số câu đúng liên tiếp – đúng liền 3 câu / 5 câu thì khen */
  const streak = useRef(0);

  // Báo bắt đầu lượt (một lần – StrictMode chạy effect 2 lần nhưng giữ nguyên ref)
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    playStart();
    showNudge({ emoji: '🚀', text: `Bắt đầu nào! Lượt này có ${session.questions.length} câu.` });
  }, [showNudge, session.questions.length]);

  const q = session.questions[index];
  const value = answers[q.id] ?? '';
  const isChecked = Boolean(checked[q.id]);
  const isLast = index === session.questions.length - 1;
  const correctSoFar = session.questions.filter((x) => checked[x.id] && isCorrect(x, answers[x.id])).length;
  const checkedCount = Object.keys(checked).length;
  const topic = session.mode === 'topic' ? TOPICS.find((t) => t.id === session.refId) : undefined;

  const finish = () => {
    // Chỉ chấm các câu đã làm (bé có thể dừng giữa chừng)
    const done = { ...session, questions: session.questions.filter((x) => checked[x.id]) };
    if (done.questions.length === 0) return onExit();
    onFinish(buildAttempt(done, answers, Math.round((Date.now() - startedAt.current) / 1000)));
  };

  const check = () => {
    if (!isAnswered(q, value)) return;
    if (checked[q.id]) return;
    setChecked((c) => ({ ...c, [q.id]: true }));
    if (isCorrect(q, value)) {
      streak.current += 1;
      if (streak.current === 3 || streak.current === 5) {
        playStreak();
        showNudge({ emoji: streak.current === 5 ? '🔥' : '⚡', text: `Đúng liền ${streak.current} câu! Giỏi quá!`, tone: 'cheer' });
      } else playCorrect();
    } else {
      streak.current = 0;
      playWrong();
    }
  };

  const next = () => {
    if (isLast) finish();
    else {
      if (index + 1 === session.questions.length - 1 && session.questions.length >= 3)
        showNudge({ emoji: '🏁', text: 'Câu cuối rồi – cố lên là về đích!' });
      setIndex((i) => i + 1);
    }
  };

  // Sang câu khác → gợi ý đóng lại (bé tự đọc đề trước)
  useEffect(() => setShowHint(false), [index]);

  // Sang câu mới → về đầu trang để thấy ngay đề bài
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) firstRender.current = false;
    else window.scrollTo({ top: 0 });
  }, [index]);

  // Phím tắt: Enter = Kiểm tra / Câu tiếp, 1–4 hoặc A–D = chọn đáp án (ô nhập tự xử lí Enter của nó)
  const onKey = useRef<(e: KeyboardEvent) => void>();
  onKey.current = (e) => {
    if (showFormulas) {
      if (e.key === 'Escape') setShowFormulas(false);
      return;
    }
    if (e.key === 'Escape' && showHint) {
      setShowHint(false);
      return;
    }
    if (e.key === 'Escape' && fullscreen && onToggleFullscreen) {
      onToggleFullscreen();
      return;
    }
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || typingTarget(e.target)) return;
    if (e.key.toLowerCase() === 'f' && onToggleFullscreen) {
      e.preventDefault();
      onToggleFullscreen();
      return;
    }
    if (e.key.toLowerCase() === 'g' && hasHint(q)) {
      e.preventDefault();
      setShowHint((v) => !v);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (isChecked) next();
      else check();
      return;
    }
    if (q.type === 'mc' && !isChecked) {
      const i = optionKey(e.key, q.options.length);
      if (i >= 0) setAnswers((a) => ({ ...a, [q.id]: String(i) }));
    }
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => onKey.current?.(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  /** Lượt có bài đọc → khung rộng để bài đọc nằm cạnh câu hỏi */
  const wide = session.questions.some((x) => x.passage);

  return (
    <section className={`mx-auto space-y-4 transition-[max-width] duration-200 ${fullscreen ? 'max-w-6xl xl:max-w-7xl' : wide ? 'max-w-4xl xl:max-w-6xl' : 'max-w-3xl xl:max-w-4xl'}`}>
      {nudge.node}
      {/* Thanh trên cùng, dính dưới đầu trang: tiến độ + nút Kiểm tra / Câu tiếp luôn ở trên, không phải kéo xuống */}
      <div className="card sticky top-[var(--header-h)] z-10 flex items-center gap-3 p-3">
        <button
          onClick={() => (checkedCount ? finish() : onExit())}
          className="btn btn-white shrink-0 px-3 py-2 text-base"
          title={checkedCount ? 'Dừng & xem kết quả' : 'Quay lại'}
        >
          <ChevronLeft className="h-5 w-5" /> <span className="hidden sm:inline">{checkedCount ? 'Dừng' : 'Quay lại'}</span>
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg font-bold leading-tight text-slate-800">
            <span aria-hidden>{topic?.emoji ?? (session.refId.startsWith(FIX_PREFIX) ? '🎯' : '🔁')}</span> {topic?.name ?? session.title}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <ProgressBar
              value={(index + (isChecked ? 1 : 0)) / session.questions.length}
              colorClass={topic?.bar ?? 'bg-gradient-to-r from-pink-400 to-orange-400'}
              className="h-3"
            />
            <span className="shrink-0 font-display text-base font-bold text-slate-600">
              {index + 1}/{session.questions.length}
            </span>
            <span className="hidden shrink-0 font-display text-base font-bold text-emerald-600 sm:inline">⭐ {correctSoFar}/{checkedCount}</span>
          </div>
        </div>
        {hasHint(q) && (
          <button onClick={() => setShowHint((v) => !v)} className={`btn shrink-0 px-3 py-2 text-base ${showHint ? 'border-amber-500 bg-amber-100 text-amber-800' : 'btn-white'}`} title="Gợi ý cách làm + bài mẫu (phím G)" aria-pressed={showHint}>
            💡 <span className="hidden md:inline">Gợi ý</span>
          </button>
        )}
        {subjectOfTopic(q.topicId) === 'toan' && (
          <button onClick={() => setShowFormulas(true)} className="btn btn-white shrink-0 px-3 py-2 text-base" title="Xem công thức (không mất bài)">
            📐 <span className="hidden md:inline">Công thức</span>
          </button>
        )}
        {onToggleFullscreen && <FullscreenButton fullscreen={fullscreen} onToggle={onToggleFullscreen} />}
        {!isChecked ? (
          <button onClick={check} disabled={!isAnswered(q, value)} className="btn btn-pink shrink-0 px-4 py-3 text-xl sm:px-6">
            <CheckCheck className="h-6 w-6" /> Kiểm tra
          </button>
        ) : (
          <button onClick={next} className="btn btn-indigo shrink-0 px-4 py-3 text-xl sm:px-6">
            {isLast ? (
              <>
                <Flag className="h-6 w-6" /> Kết quả
              </>
            ) : (
              <>
                Câu tiếp <ArrowRight className="h-6 w-6" />
              </>
            )}
          </button>
        )}
      </div>

      <QuestionCard
        key={q.id}
        question={q}
        index={index}
        value={value}
        onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
        locked={isChecked}
        showFeedback={isChecked}
        onEnter={isChecked ? next : check}
        autoFocus
      />

      {showHint && hasHint(q) && <HintPanel key={`hint-${q.id}`} question={q} session={session.questions} onClose={() => setShowHint(false)} />}

      {showFormulas && (
        <div className="fixed inset-0 z-30 flex justify-center bg-slate-900/50 p-2 sm:p-4" onClick={() => setShowFormulas(false)}>
          <div
            className="flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-[#fff9ef] shadow-2xl animate-pop"
            role="dialog"
            aria-label="Sổ tay công thức"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b-2 border-lime-200 bg-white px-4 py-3">
              <p className="min-w-0 flex-1 font-display text-xl font-bold text-slate-800">📐 Sổ tay công thức</p>
              <button onClick={() => setShowFormulas(false)} className="btn btn-indigo px-4 py-2" autoFocus>
                <X className="h-5 w-5" /> Đóng – làm tiếp
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 sm:p-5">
              <FormulaBook focusTopicId={q.topicId} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
