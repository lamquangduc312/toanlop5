import { ArrowRight, CheckCheck, ChevronLeft, Flag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TOPICS } from '../mockData';
import { buildAttempt, correctAnswerText, isAnswered, isCorrect } from '../lib/grading';
import { playCorrect, playStart, playStreak, playWrong } from '../lib/sound';
import type { Attempt, QuizSession } from '../types';
import { useNudge } from './Nudge';
import { optionKey, typingTarget } from './keys';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';

interface Props {
  session: QuizSession;
  onFinish: (attempt: Attempt) => void;
  onExit: () => void;
}

/** Chế độ luyện chủ đề / ôn câu sai: làm từng câu, chấm ngay, xem hướng dẫn giải rồi sang câu tiếp */
export default function TopicPractice({ session, onFinish, onExit }: Props) {
  const startedAt = useRef(Date.now());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const nudge = useNudge(3500);
  const showNudge = nudge.show;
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

  // Sang câu mới → về đầu trang để thấy ngay đề bài
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) firstRender.current = false;
    else window.scrollTo({ top: 0 });
  }, [index]);

  // Phím tắt: Enter = Kiểm tra / Câu tiếp, 1–4 hoặc A–D = chọn đáp án (ô nhập tự xử lí Enter của nó)
  const onKey = useRef<(e: KeyboardEvent) => void>();
  onKey.current = (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || typingTarget(e.target)) return;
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

  const isRight = isChecked && isCorrect(q, value);

  return (
    <section className="mx-auto max-w-3xl space-y-4 xl:max-w-4xl">
      {nudge.node}
      <div className="flex items-center justify-between gap-3">
        <button onClick={() => (checkedCount ? finish() : onExit())} className="btn btn-white px-3 py-2 text-base">
          <ChevronLeft className="h-5 w-5" /> {checkedCount ? 'Dừng & xem kết quả' : 'Quay lại'}
        </button>
        <span className="chip bg-white px-3 py-1.5 font-display text-base font-bold text-emerald-600 ring-2 ring-emerald-100">
          ⭐ Đúng {correctSoFar}/{checkedCount}
        </span>
      </div>

      <div className="card p-4">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-800">
          <span aria-hidden>{topic?.emoji ?? '🔁'}</span>
          {topic?.name ?? session.title}
        </h1>
        <div className="mt-2 flex items-center gap-3">
          <ProgressBar
            value={(index + (isChecked ? 1 : 0)) / session.questions.length}
            colorClass={topic?.bar ?? 'bg-gradient-to-r from-pink-400 to-orange-400'}
            className="h-4"
          />
          <span className="shrink-0 font-display text-lg font-bold text-slate-600">
            {index + 1}/{session.questions.length}
          </span>
        </div>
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

      {/* Thanh nút dính đáy màn hình – luôn bấm được, không cần kéo chuột */}
      <div className="card sticky bottom-3 z-10 flex items-center gap-3 p-3">
        {isChecked && (
          <p className={`min-w-0 flex-1 font-display text-lg font-bold sm:text-xl ${isRight ? 'text-emerald-600' : 'text-red-600'}`}>
            {q.type === 'self' ? (isRight ? '👍 Đúng' : '💪 Chưa đúng') : isRight ? '✅ Đúng rồi!' : <>❌ Đáp án: <span className="text-emerald-700">{correctAnswerText(q)}</span></>}
          </p>
        )}
        <div className="ml-auto shrink-0">
          {!isChecked ? (
            <button onClick={check} disabled={!isAnswered(q, value)} className="btn btn-pink px-8 py-3 text-xl">
              <CheckCheck className="h-6 w-6" /> Kiểm tra
            </button>
          ) : (
            <button onClick={next} className="btn btn-indigo px-8 py-3 text-xl">
              {isLast ? (
                <>
                  <Flag className="h-6 w-6" /> Xem kết quả
                </>
              ) : (
                <>
                  Câu tiếp <ArrowRight className="h-6 w-6" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
