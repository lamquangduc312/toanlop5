import { Maximize2, Minimize2 } from 'lucide-react';

interface Props {
  fullscreen: boolean;
  onToggle: () => void;
}

/** Nút mở / thu gọn toàn màn hình khi làm bài (kích thước ≥ 44 px cho iPad) */
export default function FullscreenButton({ fullscreen, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      className={`btn min-h-[44px] min-w-[44px] shrink-0 px-3 py-2 text-base ${fullscreen ? 'border-indigo-500 bg-indigo-100 text-indigo-800' : 'btn-white'}`}
      title={fullscreen ? 'Thu gọn màn hình (phím F)' : 'Mở toàn màn hình (phím F)'}
      aria-label={fullscreen ? 'Thu gọn màn hình' : 'Mở toàn màn hình'}
      aria-pressed={fullscreen}
    >
      {fullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
      <span className="hidden xl:inline">{fullscreen ? 'Thu gọn' : 'Toàn màn hình'}</span>
    </button>
  );
}
