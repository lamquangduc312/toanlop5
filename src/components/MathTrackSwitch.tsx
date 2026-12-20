import { MATH_TRACKS } from '../subjects';
import type { MathTrack } from '../types';

interface Props {
  track: MathTrack;
  onChange: (t: MathTrack) => void;
}

/** Thanh chọn chặng học môn Toán: Học kỳ 1 · Học kỳ 2 · ĐGNL vào lớp 6 */
export default function MathTrackSwitch({ track, onChange }: Props) {
  return (
    <div className="flex items-center gap-1.5 rounded-2xl bg-slate-100 p-1.5" role="tablist" aria-label="Chọn giai đoạn ôn tập Toán">
      {MATH_TRACKS.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={track === t.id}
          onClick={() => onChange(t.id)}
          className={`flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-b-4 px-3 py-2 font-display text-sm font-bold transition sm:text-base ${
            track === t.id ? t.active : 'border-transparent text-slate-600 hover:bg-white'
          }`}
        >
          <span aria-hidden>{t.emoji}</span>
          <span className="sm:hidden">{t.short}</span>
          <span className="hidden sm:inline">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
