import { RotateCcw } from 'lucide-react';
import { MISTAKES } from '../lib/mistakes';
import type { Stats } from '../types';
import ProgressBar from './ProgressBar';

interface Props {
  stats: Stats;
  /** Làm lại các câu đã mắc một loại lỗi */
  onPractice: (questionIds: string[], title: string) => void;
}

export default function MistakeStats({ stats, onPractice }: Props) {
  const { mistakes, recentWrong, unclassifiedWrong } = stats;
  const classified = recentWrong - unclassifiedWrong;

  return (
    <div className="card p-5">
      <h2 className="text-2xl font-bold text-slate-800">🔍 Mình hay sai vì đâu?</h2>
      {recentWrong === 0 ? (
        <p className="py-4 text-center text-slate-500">Chưa có câu sai nào để thống kê. 🎉</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-slate-500">
            Xét {recentWrong} câu sai gần nhất: nhận ra lỗi ở {classified} câu
            {unclassifiedWrong > 0 ? `, ${unclassifiedWrong} câu sai vì lí do khác (hiểu sai đề, chọn sai cách giải…)` : ''}.
          </p>
          {mistakes.length === 0 ? (
            <p className="mt-3 text-slate-600">Chưa thấy lỗi nào lặp lại theo kiểu quen thuộc. Xem lại hướng dẫn giải từng câu sai nhé!</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {mistakes.map((m) => {
                const info = MISTAKES[m.id];
                return (
                  <li key={m.id} className="rounded-2xl border-2 border-slate-100 p-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-2xl" aria-hidden>
                        {info.emoji}
                      </span>
                      <span className="min-w-0 flex-1 font-bold text-slate-800">{info.label}</span>
                      <span className="font-display text-lg font-extrabold text-rose-600">{m.count} lần</span>
                    </div>
                    <div className="mt-2">
                      <ProgressBar value={m.count / mistakes[0].count} colorClass="bg-rose-400" />
                    </div>
                    <p className="mt-2 text-sm text-slate-600">💡 {info.tip}</p>
                    <button
                      onClick={() => onPractice(m.questionIds, `Luyện tránh lỗi: ${info.label}`)}
                      className="btn btn-white mt-2 px-3 py-1.5 text-sm"
                    >
                      <RotateCcw className="h-4 w-4" /> Làm lại {m.questionIds.length} câu mắc lỗi này
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
