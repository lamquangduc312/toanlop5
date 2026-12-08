import { formatScore } from '../lib/grading';
import type { ScoreSummary, TopicLevel } from '../types';

/**
 * Một bảng màu chung cho mọi nơi hiện mức ôn tập (thẻ đề, thẻ chủ đề, Viết văn, Tiến bộ):
 * xanh lá = giỏi · xanh dương = khá · vàng = cần ôn · hồng = làm lại · trắng = chưa làm.
 */
export const TONES = {
  good: { card: 'border-emerald-400 bg-emerald-50', badge: 'bg-emerald-500 border-emerald-700', text: 'text-emerald-700', bar: 'bg-emerald-500' },
  ok: { card: 'border-sky-400 bg-sky-50', badge: 'bg-sky-500 border-sky-700', text: 'text-sky-700', bar: 'bg-sky-500' },
  low: { card: 'border-amber-400 bg-amber-50', badge: 'bg-amber-500 border-amber-700', text: 'text-amber-800', bar: 'bg-amber-400' },
  bad: { card: 'border-rose-400 bg-rose-50', badge: 'bg-rose-500 border-rose-700', text: 'text-rose-700', bar: 'bg-rose-500' },
  none: { card: 'border-slate-200 bg-white', badge: 'bg-slate-400 border-slate-600', text: 'text-slate-500', bar: 'bg-slate-300' },
} as const;
export type Tone = keyof typeof TONES;

/** Điểm thang 10 (đề, bậc Viết văn) */
export const SCORE_LEVELS: { min: number; label: string; tone: Tone }[] = [
  { min: 9, label: '🏆 Giỏi', tone: 'good' },
  { min: 7, label: '🌟 Khá', tone: 'ok' },
  { min: 5, label: '💪 Cần ôn', tone: 'low' },
  { min: 0, label: '🌱 Làm lại', tone: 'bad' },
];
export const scoreLevel = (score: number) => SCORE_LEVELS.find((l) => score >= l.min)!;

/** Mức thành thạo chủ đề (tỉ lệ đúng 30 câu gần nhất, xem lib/stats.ts) */
export const TOPIC_TONE: Record<TopicLevel, { label: string; tone: Tone; range: string }> = {
  good: { label: '🌟 Giỏi', tone: 'good', range: '≥ 85%' },
  ok: { label: '🙂 Khá', tone: 'ok', range: '60–84%' },
  weak: { label: '💪 Cần ôn', tone: 'bad', range: '< 60%' },
  few: { label: '⏳ Đang luyện', tone: 'none', range: '' },
  none: { label: '🌱 Chưa luyện', tone: 'none', range: '' },
};

/** Chú thích màu theo điểm – một dòng chip */
export function ScoreLegend({ scroll = false }: { scroll?: boolean }) {
  return (
    // scroll: điện thoại một hàng vuốt ngang (không xuống 3 dòng), màn rộng xuống dòng bình thường
    <div className={`flex gap-1.5 text-xs ${scroll ? 'flex-nowrap overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible [&>*]:shrink-0' : 'flex-wrap'}`}>
      {SCORE_LEVELS.map((l, i) => (
        <span key={l.label} className={`chip border-2 ${TONES[l.tone].card} ${TONES[l.tone].text}`}>
          {l.label} {i === 0 ? '≥ 9' : `${l.min}–${formatScore(SCORE_LEVELS[i - 1].min - 0.1)}`}
        </span>
      ))}
      <span className={`chip border-2 ${TONES.none.card} ${TONES.none.text}`}>Chưa làm</span>
    </div>
  );
}

/** Chú thích màu theo mức thành thạo chủ đề */
export function TopicLegend() {
  return (
    <div className="flex flex-wrap gap-1.5 text-xs">
      {(['good', 'ok', 'weak'] as const).map((lv) => {
        const t = TOPIC_TONE[lv];
        return (
          <span key={lv} className={`chip border-2 ${TONES[t.tone].card} ${TONES[t.tone].text}`}>
            {t.label} {t.range}
          </span>
        );
      })}
      <span className={`chip border-2 ${TONES.none.card} ${TONES.none.text}`}>Chưa đủ câu</span>
    </div>
  );
}

/** Điểm cao nhất – thấp nhất khi đã làm lại cả bài từ lần 2 (thẻ đề, thẻ chủ đề – mọi môn) */
export function ScoreRange({ summary, className = '' }: { summary?: ScoreSummary; className?: string }) {
  if (!summary || summary.count < 2) return null;
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 font-semibold ${className}`} title={`${summary.count} lần làm cả bài`}>
      <span className="text-emerald-600">⬆ Cao {formatScore(summary.best)}</span>
      <span className="text-rose-600">⬇ Thấp {formatScore(summary.worst)}</span>
    </span>
  );
}
