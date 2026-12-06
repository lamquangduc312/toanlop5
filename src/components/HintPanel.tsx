import { Eye, RefreshCw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FIGURES } from '../figures';
import { correctAnswerText } from '../lib/grading';
import { hintExamples, hintTopic } from '../lib/hints';
import type { Question } from '../types';
import { Figure } from './QuestionCard';

interface Props {
  question: Question;
  /** Các câu của lượt đang làm – bài mẫu không được trùng số liệu với câu nào */
  session: Question[];
  onClose: () => void;
}

/** Cửa sổ nổi 💡 Gợi ý cho câu lời văn: cách làm của dạng + một bài mẫu cùng dạng (khác câu đang làm) có lời giải */
export default function HintPanel({ question, session, onClose }: Props) {
  const topic = hintTopic(question);
  const examples = useMemo(() => hintExamples(question, session), [question, session]);
  const [k, setK] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const ex = examples[k % Math.max(1, examples.length)];
  const figure = ex?.figure ? FIGURES[ex.figure] : undefined;

  const another = () => {
    setK((i) => i + 1);
    setShowSolution(false);
  };

  return (
    <div className="fixed inset-0 z-30 flex justify-center bg-slate-900/50 p-2 sm:p-4" onClick={onClose}>
      <div
        className="flex h-full w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#fff9ef] shadow-2xl animate-pop"
        role="dialog"
        aria-label="Gợi ý"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b-2 border-amber-200 bg-white px-4 py-3">
          <p className="min-w-0 flex-1 truncate font-display text-xl font-bold text-slate-800">
            💡 Gợi ý · <span className={topic?.text}>{topic?.name.replace(/^Lời văn: /, '')}</span>
          </p>
          <button onClick={onClose} className="btn btn-indigo shrink-0 px-4 py-2" autoFocus>
            <X className="h-5 w-5" /> <span className="hidden sm:inline">Đóng – làm tiếp</span>
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-3 sm:p-5">
          {topic && topic.tips.length > 0 && (
            <div className="card p-4">
              <p className="font-display text-lg font-bold text-amber-700">🧭 Cách làm</p>
              <ul className="mt-2 space-y-2">
                {topic.tips.map((t) => (
                  <li key={t} className="flex gap-2 leading-relaxed text-slate-700">
                    <span aria-hidden>💡</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {ex && (
            <div className="card p-4">
              <div className="flex items-center gap-2">
                <p className="flex-1 font-display text-lg font-bold text-indigo-700">
                  📝 Bài mẫu {examples.length > 1 && <span className="text-sm text-slate-400">{(k % examples.length) + 1}/{examples.length}</span>}
                </p>
                {examples.length > 1 && (
                  <button onClick={another} className="btn btn-white px-3 py-1.5 text-sm">
                    <RefreshCw className="h-4 w-4" /> Bài khác
                  </button>
                )}
              </div>
              <p className="mt-2 whitespace-pre-line text-lg leading-relaxed text-slate-800">{ex.prompt}</p>
              {ex.type === 'mc' && (
                <ul className="mt-2 grid gap-1 text-slate-700 sm:grid-cols-2">
                  {ex.options.map((o, i) => (
                    <li key={i}>
                      <b>{'ABCDEF'[i]}.</b> {o}
                    </li>
                  ))}
                </ul>
              )}
              {figure && <Figure svg={figure} />}
              {!showSolution ? (
                <button onClick={() => setShowSolution(true)} className="btn btn-pink mt-3 px-4 py-2">
                  <Eye className="h-5 w-5" /> Xem lời giải
                </button>
              ) : (
                <div className="mt-3 rounded-xl border-2 border-amber-200 bg-amber-50 p-3.5 text-slate-700 animate-pop">
                  <p className="whitespace-pre-line leading-relaxed">{ex.explanation}</p>
                  <p className="mt-2 font-bold text-emerald-700">
                    Đáp số: {correctAnswerText(ex)}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
