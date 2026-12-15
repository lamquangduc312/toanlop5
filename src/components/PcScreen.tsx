import type { ReactNode } from 'react';
import type { PcScreenId } from '../th/screens';

interface QuizProps {
  /** Phương án trắc nghiệm = tên nút trên màn hình */
  options: string[];
  /** Chỉ số phương án đang chọn ('' = chưa chọn) */
  value: string;
  answer: number;
  showFeedback?: boolean;
  locked?: boolean;
  onPick?: (index: number) => void;
}

interface Props {
  screen: PcScreenId;
  /** Có `quiz` = câu hỏi bấm chọn trên màn hình */
  quiz?: QuizProps;
  /** Thẻ học thuộc: các nút cần nhớ, đánh số theo thứ tự bấm */
  marks?: string[];
  className?: string;
}

/**
 * Màn hình máy tính giả (Tin học): Word, File Explorer, trình duyệt, bàn phím, cây thư mục.
 * Tên nút cố định ở src/th/screens.ts.
 */
export default function PcScreen({ screen, quiz, marks, className = '' }: Props) {
  /** Một nút trên màn hình: tô màu theo trạng thái câu hỏi / số thứ tự của thẻ học thuộc */
  const el = (name: string, content: ReactNode, cls = '') => {
    const step = marks ? marks.indexOf(name) : -1;
    const badge = step >= 0 && (
      <span className="absolute -left-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-pink-500 text-[11px] font-extrabold text-white shadow">
        {marks!.length > 1 ? step + 1 : '★'}
      </span>
    );
    if (!quiz) {
      return (
        <span key={name} className={`relative ${cls} ${step >= 0 ? 'z-10 ring-4 ring-yellow-300' : ''}`}>
          {content}
          {badge}
        </span>
      );
    }
    const i = quiz.options.indexOf(name);
    if (i < 0) return <span key={name} className={`relative ${cls}`}>{content}</span>;
    const selected = quiz.value === String(i);
    let ring = 'ring-2 ring-sky-300 ring-offset-1';
    if (selected) ring = 'ring-4 ring-pink-400 bg-pink-100';
    if (quiz.showFeedback && i === quiz.answer) ring = 'ring-4 ring-emerald-400 bg-emerald-100';
    else if (quiz.showFeedback && selected) ring = 'ring-4 ring-red-400 bg-red-100';
    return (
      <button
        key={name}
        type="button"
        aria-label={name}
        disabled={quiz.locked}
        onClick={() => quiz.onPick?.(i)}
        className={`relative z-10 ${cls} ${ring} transition active:scale-95 disabled:cursor-default disabled:active:scale-100`}
      >
        {content}
      </button>
    );
  };

  return <div className={`select-none overflow-hidden rounded-2xl border-2 border-slate-300 bg-white text-slate-800 ${className}`}>{BODY[screen](el)}</div>;
}

type El = (name: string, content: ReactNode, cls?: string) => ReactNode;

const tab = 'inline-flex min-h-[36px] items-center rounded-md px-2 text-[13px] font-semibold';
const tool = 'grid min-h-[44px] min-w-[44px] place-items-center rounded-lg border border-slate-300 bg-white text-xl';

/** Thanh tiêu đề + dải tab của Word */
const wordTop = (el: El, active: 'Home' | 'Insert' | 'File') => (
  <>
    <div className="flex items-center gap-2 bg-[#2b579a] px-3 py-1.5 text-xs font-bold text-white">
      <span className="grid h-5 w-5 place-items-center rounded bg-white text-[11px] font-black text-[#2b579a]">W</span>
      Bài thực hành 1 – Word
    </div>
    <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5">
      {(['File', 'Home', 'Insert', 'Layout'] as const).map((t) =>
        el(t, t, `${tab} ${t === active ? 'bg-white text-[#2b579a] shadow-sm' : 'text-slate-600'} ${t === 'File' ? 'bg-[#2b579a]/10' : ''}`),
      )}
    </div>
  </>
);

const BODY: Record<PcScreenId, (el: El) => ReactNode> = {
  'word-home': (el) => (
    <>
      {wordTop(el, 'Home')}
      <div className="space-y-2 bg-white p-3">
        <div className="flex flex-wrap gap-2">
          {el('Phông chữ (Font)', <span className="flex min-h-[40px] items-center gap-1 px-2 text-sm">Times New Roman ▾</span>, 'rounded-lg border border-slate-300 bg-white')}
          {el('Cỡ chữ (Font Size)', <span className="flex min-h-[40px] items-center gap-1 px-2 text-sm">14 ▾</span>, 'rounded-lg border border-slate-300 bg-white')}
        </div>
        <div className="flex flex-wrap gap-2">
          {el('B (Bold)', <b className="font-serif">B</b>, tool)}
          {el('I (Italic)', <i className="font-serif">I</i>, tool)}
          {el('U (Underline)', <u className="font-serif">U</u>, tool)}
          {el(
            'A (Font Color)',
            <span className="flex flex-col items-center leading-none">
              <span className="font-serif">A</span>
              <span className="mt-0.5 h-1 w-5 rounded bg-red-500" />
            </span>,
            tool,
          )}
        </div>
        <p className="text-center text-[11px] font-bold uppercase tracking-wide text-slate-400">Font</p>
      </div>
      <div className="border-t border-slate-200 bg-slate-100 p-3">
        <p className="rounded bg-white p-2 text-sm leading-relaxed shadow-sm">
          Mùa xuân, mặt hồ <b>trong xanh</b>, làm hồ <i>lấp lánh</i>, khung cảnh <u>thật thơ mộng</u>.
        </p>
      </div>
    </>
  ),

  'word-insert': (el) => (
    <>
      {wordTop(el, 'Insert')}
      <div className="flex flex-wrap gap-2 bg-white p-3">
        {el('Pictures', <span className="flex flex-col items-center px-1 text-[11px] font-semibold"><span className="text-2xl leading-none">🖼️</span><span>Pictures</span></span>, tool)}
        {el('Shapes', <span className="flex flex-col items-center px-1 text-[11px] font-semibold"><span className="text-2xl leading-none">🔷</span><span>Shapes</span></span>, tool)}
        {el('Table', <span className="flex flex-col items-center px-1 text-[11px] font-semibold"><span className="text-2xl leading-none">▦</span><span>Table</span></span>, tool)}
      </div>
      <div className="border-t border-slate-200 bg-slate-100 p-3">
        <div className="flex items-start gap-2 rounded bg-white p-2 shadow-sm">
          <div className="relative grid h-16 w-20 shrink-0 place-items-center rounded border-2 border-sky-400 bg-emerald-100 text-2xl">🌱</div>
          {el(
            'Layout Options',
            <span className="flex flex-col items-center">
              <span className="text-base leading-none">⌒</span>
              <span className="h-0.5 w-5 bg-slate-500" />
            </span>,
            'grid min-h-[44px] min-w-[44px] place-items-center rounded-md border border-slate-400 bg-white',
          )}
          <p className="text-xs leading-relaxed text-slate-500">Mùa đông đã qua, mùa xuân bắt đầu trở về…</p>
        </div>
      </div>
    </>
  ),

  'word-file': (el) => (
    <div className="flex">
      <div className="flex w-32 shrink-0 flex-col gap-1 bg-[#2b579a] p-2 text-white">
        <span className="px-1 pb-1 text-lg">←</span>
        {(['New', 'Open', 'Save', 'Save As', 'Print'] as const).map((t) => el(t, t, 'flex min-h-[40px] items-center rounded-md px-2 text-left text-sm font-semibold hover:bg-white/10'))}
      </div>
      <div className="flex-1 p-3 text-sm text-slate-400">
        <p className="font-bold text-slate-600">File</p>
        <p className="mt-2 text-xs">💾 Ctrl + S</p>
      </div>
    </div>
  ),

  explorer: (el) => (
    <>
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-2 py-1.5 text-xs">
        <span className="font-bold text-amber-600">📁</span>
        <span className="flex-1 truncate rounded border border-slate-200 bg-white px-2 py-1">This PC › Data (D:)</span>
        {el('Ô Search', <span className="flex min-h-[36px] items-center gap-1 px-2 text-slate-500">🔍 Search</span>, 'rounded border border-slate-300 bg-white')}
      </div>
      <div className="relative min-h-[16.75rem] bg-white p-3 text-xs">
        <div className="flex gap-4">
          <span className="flex flex-col items-center">📁<span>BAI TAP</span></span>
          <span className="flex flex-col items-center">📁<span>TAI LIEU</span></span>
        </div>
        {/* Menu chuột phải */}
        <div className="absolute left-6 top-14 w-36 rounded-lg border border-slate-300 bg-white py-1 text-[13px] shadow-lg">
          {el('View', <span className="flex min-h-[36px] items-center px-3">View ›</span>, 'block w-full text-left')}
          {el('Sort by', <span className="flex min-h-[36px] items-center px-3">Sort by ›</span>, 'block w-full text-left')}
          {el('Refresh', <span className="flex min-h-[36px] items-center px-3">Refresh</span>, 'block w-full text-left')}
          <div className="my-1 border-t border-slate-200" />
          {el('New', <span className="flex min-h-[36px] items-center px-3 font-semibold">New ›</span>, 'block w-full bg-sky-50 text-left')}
        </div>
        {/* Menu con của New */}
        <div className="absolute left-[9.5rem] top-[11.25rem] w-36 rounded-lg border border-slate-300 bg-white py-1 text-[13px] shadow-lg">
          {el('Folder', <span className="flex min-h-[36px] items-center gap-1 px-3">📁 Folder</span>, 'block w-full text-left')}
          {el('Text Document', <span className="flex min-h-[36px] items-center gap-1 px-3">📄 Text Document</span>, 'block w-full text-left')}
        </div>
      </div>
    </>
  ),

  browser: (el) => (
    <>
      <div className="flex items-center gap-2 bg-slate-200 px-2 py-1.5 text-xs">
        <span className="text-slate-500">← →</span>
        {el('Thanh địa chỉ', <span className="flex min-h-[36px] items-center px-2 text-slate-600">🔒 thieunhi.vn</span>, 'flex-1 rounded-full bg-white text-left')}
      </div>
      <div className="space-y-2 bg-white p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-base font-extrabold text-sky-600">Báo Thiếu Nhi</span>
          <span className="flex items-center gap-1">
            {el('Ô tìm kiếm', <span className="flex min-h-[36px] w-24 items-center px-2 text-xs text-slate-400">Nhập từ khoá…</span>, 'rounded-lg border border-slate-300 bg-white text-left')}
            {el('Nút Tìm kiếm', <span className="text-lg">🔍</span>, 'grid min-h-[40px] min-w-[40px] place-items-center rounded-lg bg-sky-500')}
          </span>
        </div>
        {el(
          'Các chủ đề',
          <span className="flex flex-wrap gap-1 p-1 text-[12px] font-semibold text-white">
            {['Tin tức', 'Học tập', 'Khoa học', 'Giải trí'].map((t) => (
              <span key={t} className="rounded bg-sky-600 px-2 py-1">
                {t}
              </span>
            ))}
          </span>,
          'block w-full rounded-lg text-left',
        )}
        <div className="grid grid-cols-2 gap-2">
          <div className="h-10 rounded bg-slate-100" />
          <div className="h-10 rounded bg-slate-100" />
        </div>
      </div>
    </>
  ),

  keyboard: (el) => {
    const key = 'grid min-h-[48px] place-items-center rounded-lg border-2 border-b-4 border-slate-300 bg-slate-50 px-2 text-sm font-bold';
    return (
      <div className="space-y-2 bg-slate-200 p-3">
        <div className="rounded bg-white p-2 text-sm">
          Hồ Gươ<span className="animate-pulse font-sans font-bold text-pink-500">|</span>m
        </div>
        <div className="grid grid-cols-4 gap-2">
          <span className={`${key} col-span-2 text-slate-300`}>…</span>
          {el('Backspace', '⌫ Backspace', `${key} col-span-2 w-full`)}
          <span className={`${key} text-slate-300`}>…</span>
          {el('S', 'S', `${key} w-full`)}
          {el('Delete', 'Delete', `${key} w-full`)}
          {el('Enter', 'Enter ↵', `${key} w-full`)}
          {el('Ctrl', 'Ctrl', `${key} w-full`)}
          <span className={`${key} col-span-3 text-slate-300`}>space</span>
        </div>
      </div>
    );
  },

  tree: (el) => {
    const node = 'flex w-fit min-h-[40px] items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2 text-sm font-bold';
    const line = 'ml-4 border-l-2 border-dashed border-amber-300 pl-3 space-y-1.5';
    return (
      <div className="bg-white p-3 font-mono">
        <p className="mb-1 text-xs text-slate-400">💽 Ổ đĩa D</p>
        <div className={line}>
          {el('TIN HOC 5', <>📁 TIN HOC 5</>, node)}
          <div className={line}>
            {el('HOC TAP', <>📁 HOC TAP</>, node)}
            <div className={line}>
              {el('BAI TAP', <>📁 BAI TAP</>, node)}
              {el('TAI LIEU', <>📁 TAI LIEU</>, node)}
            </div>
            {el('GIAI TRI', <>📁 GIAI TRI</>, node)}
            <div className={line}>
              {el('HINH ANH', <>📁 HINH ANH</>, node)}
              {el('AM NHAC', <>📁 AM NHAC</>, node)}
            </div>
          </div>
        </div>
      </div>
    );
  },
};
