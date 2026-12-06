import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ExamMistake } from '../lib/examReview';
import type { Exam } from '../types';
import QuestionCard from './QuestionCard';

interface Props {
  exam: Exam;
  title: string;
  mistakes: ExamMistake[];
  onFix: () => void;
  onClose: () => void;
}

/** Màn hình toàn trang xem lại mọi câu đã từng sai của một đề: bài làm sai gần nhất, đáp án đúng, hướng dẫn giải */
export default function ExamMistakesPanel({ exam, title, mistakes, onFix, onClose }: Props) {
  const still = mistakes.filter((m) => m.stillWrong);
  const [filter, setFilter] = useState<'all' | 'still'>(still.length ? 'still' : 'all');
  const list = filter === 'still' ? still : mistakes;

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  // Toàn màn hình: khoá cuộn trang phía sau, đóng lại thì trả về đúng chỗ cũ
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-[#fff9ef]" role="dialog" aria-modal="true" aria-label={`Câu sai – ${exam.title}`}>
      <div className="border-b-2 border-rose-200 bg-white shadow-sm">
        <div className="mx-auto max-w-5xl space-y-2 px-3 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <p className="min-w-0 flex-1 truncate font-display text-xl font-bold text-slate-800">👀 Câu sai · {title}</p>
            <button onClick={onClose} className="btn btn-indigo shrink-0 px-3 py-2" autoFocus aria-label="Đóng">
              <X className="h-5 w-5" /> <span className="hidden sm:inline">Đóng</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['still', `❌ Còn sai (${still.length})`],
                ['all', `📒 Đã từng sai (${mistakes.length})`],
              ] as const
            ).map(([f, label]) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`btn px-3 py-1.5 text-sm ${filter === f ? 'border-pink-700 bg-pink-500 text-white' : 'btn-white'}`}
              >
                {label}
              </button>
            ))}
            {still.length > 0 && (
              <button onClick={onFix} className="btn ml-auto border-rose-700 bg-rose-500 px-3 py-1.5 text-sm text-white hover:bg-rose-400">
                🎯 Làm {still.length} câu sai
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl space-y-4 p-2 sm:p-6">
          {list.length === 0 ? (
            <p className="card p-8 text-center font-display text-2xl font-bold text-emerald-600">✅ Hết câu sai</p>
          ) : (
            list.map((m) => (
              <div key={m.question.id}>
                <p className="mb-1 flex flex-wrap gap-1.5 px-1 text-sm">
                  {m.stillWrong ? (
                    <span className="chip bg-rose-100 text-rose-700">❌ Còn sai</span>
                  ) : (
                    <span className="chip bg-emerald-100 text-emerald-700">✅ Đã sửa</span>
                  )}
                  {m.wrongTimes > 0 && <span className="chip bg-white text-slate-600">Sai {m.wrongTimes} lần</span>}
                </p>
                <QuestionCard question={m.question} index={m.index} value={m.lastWrongAnswer} locked showFeedback />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
