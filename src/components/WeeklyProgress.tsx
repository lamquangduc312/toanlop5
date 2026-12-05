import type { LearningPart } from '../mockData';
import { formatScore } from '../lib/grading';
import type { WeekRow } from '../lib/progress';

/** Màu ô theo tỉ lệ đúng – cùng ngưỡng với mức thành thạo (60% / 85%), luôn kèm con số */
function cellClass(acc: number) {
  if (acc < 0.6) return 'bg-red-100 text-red-800';
  if (acc < 0.85) return 'bg-amber-100 text-amber-900';
  return 'bg-emerald-100 text-emerald-800';
}

/** Ô ít câu (< 5) – con số chưa chắc chắn, làm mờ */
const FEW = 5;

export default function WeeklyProgress({ weeks, parts, examMin }: { weeks: WeekRow[]; parts: LearningPart[]; examMin: number }) {
  const examWeeks = weeks.filter((w) => w.examAvg !== null);

  return (
    <div className="card p-5">
      <h2 className="text-2xl font-bold text-slate-800">📈 Tiến bộ theo tuần</h2>
      {weeks.length === 0 ? (
        <p className="py-6 text-center text-slate-500">Làm bài vài tuần là biểu đồ sẽ hiện ra ở đây nhé! 🌱</p>
      ) : (
        <>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-700">Điểm trung bình đề {examMin} phút</h3>
          {examWeeks.length === 0 ? (
            <p className="mt-1 text-sm text-slate-500">Chưa làm đề {examMin} phút nào – sang tab Làm đề để có điểm theo tuần.</p>
          ) : (
            <div className="mt-2 overflow-x-auto">
              <div className="relative flex h-48 min-w-max items-end gap-3 border-b border-slate-200 px-1 pt-6" role="img" aria-label="Biểu đồ điểm đề trung bình theo tuần">
                {/* Vạch mốc 5 và 8 điểm */}
                {[5, 8].map((mark) => (
                  <div key={mark} className="pointer-events-none absolute inset-x-0 border-t border-dashed border-slate-200" style={{ bottom: `${(mark / 10) * 140}px` }}>
                    <span className="absolute -top-2.5 right-0 bg-white pl-1 text-[10px] text-slate-400">{mark} điểm</span>
                  </div>
                ))}
                {weeks.map((w) => (
                  <div key={w.key} className="group relative flex w-12 flex-col items-center justify-end" style={{ height: '168px' }}>
                    {w.examAvg !== null ? (
                      <>
                        <span className="mb-1 font-display text-sm font-bold text-slate-700">{formatScore(w.examAvg)}</span>
                        <div
                          className="w-8 rounded-t-[4px] bg-indigo-500 transition group-hover:bg-indigo-600"
                          style={{ height: `${Math.max(2, (w.examAvg / 10) * 140)}px` }}
                          title={`Tuần ${w.label}: TB ${formatScore(w.examAvg)} điểm · ${w.examCount} đề`}
                        />
                      </>
                    ) : (
                      <span className="mb-1 text-xs text-slate-300">–</span>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex min-w-max gap-3 px-1 pt-1">
                {weeks.map((w) => (
                  <span key={w.key} className="w-12 text-center text-xs text-slate-500">
                    {w.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          <h3 className="mt-6 font-display text-lg font-bold text-slate-700">Tỉ lệ làm đúng từng phần</h3>
          <p className="text-xs text-slate-500">Tính cả lượt luyện và đề. Ô mờ: tuần đó làm ít hơn {FEW} câu của phần.</p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-max border-separate border-spacing-1 text-sm">
              <thead>
                <tr>
                  <th className="px-2 py-1 text-left font-semibold text-slate-500">Tuần bắt đầu</th>
                  {weeks.map((w) => (
                    <th key={w.key} className="px-1 py-1 text-center font-semibold text-slate-500">
                      {w.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parts.map((part, pi) => (
                  <tr key={part.id}>
                    <td className="whitespace-nowrap px-2 py-1 font-medium text-slate-700">
                      {part.emoji} {pi + 1}. {part.title}
                    </td>
                    {weeks.map((w) => {
                      const acc = w.parts[pi];
                      const n = w.partCounts[pi];
                      return (
                        <td
                          key={w.key}
                          className={`min-w-[52px] rounded-lg px-1 py-1.5 text-center font-display font-bold ${acc === null ? 'text-slate-300' : cellClass(acc)} ${acc !== null && n < FEW ? 'opacity-50' : ''}`}
                          title={acc === null ? 'Không làm câu nào' : `${Math.round(acc * 100)}% đúng · ${n} câu`}
                        >
                          {acc === null ? '–' : `${Math.round(acc * 100)}%`}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-600">
            <span className="chip bg-red-100 text-red-800">dưới 60%: cần ôn</span>
            <span className="chip bg-amber-100 text-amber-900">60 – 84%: khá</span>
            <span className="chip bg-emerald-100 text-emerald-800">từ 85%: giỏi</span>
          </div>
        </>
      )}
    </div>
  );
}
