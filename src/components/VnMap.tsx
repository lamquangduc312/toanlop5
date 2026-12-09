import { useId, useState } from 'react';
import { CAM_POLY, LAND, MAP_LAYERS, MAP_LAYER_LIST, VN_POLY, px, type MapLayer, type MapRegion } from '../ls/map';

/** Kinh độ / vĩ độ → SVG (cùng phép chiếu với src/ls/map.ts) */
const latY = (lat: number) => px([100, lat])[1];

interface QuizProps {
  /** Phương án trắc nghiệm = tên vùng */
  options: string[];
  /** Chỉ số phương án đang chọn ('' = chưa chọn) */
  value: string;
  answer: number;
  showFeedback?: boolean;
  locked?: boolean;
  onPick?: (index: number) => void;
}

interface Props {
  layer: MapLayer;
  /** Có `quiz` = câu hỏi bấm chọn; không có = khám phá (bấm để xem tên) */
  quiz?: QuizProps;
  /** Khám phá: hiện tên mọi vùng */
  showAll?: boolean;
  picked?: string | null;
  onExplore?: (name: string) => void;
  className?: string;
}

const PICK = '#f472b6';
const RIGHT = '#4ade80';
const WRONG = '#f87171';

/** Bản đồ Việt Nam giản lược – bấm vào vùng để trả lời (câu `map`) hoặc để xem tên (tab Học thuộc) */
export default function VnMap({ layer, quiz, showAll, picked, onExplore, className = '' }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const base = MAP_LAYERS[layer];
  const [vx, vy, vw, vh] = base.viewBox;
  /** Số đơn vị SVG ứng với 1 điểm ảnh khi bản đồ rộng ~320 px */
  const u = vw / 320;

  const state = (r: MapRegion) => {
    if (!quiz) return { clickable: true, fill: picked === r.name ? PICK : r.fill, label: showAll || picked === r.name || r.sea };
    const i = quiz.options.indexOf(r.name);
    if (i < 0) return { clickable: false, fill: r.fill, label: true };
    const selected = quiz.value === String(i);
    if (quiz.showFeedback && i === quiz.answer) return { clickable: false, fill: RIGHT, label: true };
    if (quiz.showFeedback && selected) return { clickable: false, fill: WRONG, label: true };
    return { clickable: !quiz.locked, fill: selected ? PICK : r.fill, label: false };
  };

  const click = (r: MapRegion) => {
    if (!quiz) return onExplore?.(r.name);
    const i = quiz.options.indexOf(r.name);
    if (i >= 0 && !quiz.locked) quiz.onPick?.(i);
  };

  const shape = (r: MapRegion, fill: string, clickable: boolean) => {
    const common = {
      fill,
      stroke: '#ffffff',
      strokeWidth: 0.8 * u,
      className: clickable ? 'cursor-pointer transition-opacity hover:opacity-80' : undefined,
      onClick: clickable ? () => click(r) : undefined,
    };
    const s = r.shape;
    if (s.kind === 'poly') return s.points.map((p, i) => <polygon key={i} points={p} {...common} />);
    if (s.kind === 'clip')
      return (
        <rect x={vx} y={latY(s.lat[1])} width={vw} height={latY(s.lat[0]) - latY(s.lat[1])} clipPath={`url(#${uid}-${s.clip})`} {...common} />
      );
    if (s.kind === 'point') {
      const [x, y] = px(s.at);
      return (
        <g onClick={common.onClick} className={common.className}>
          <circle cx={x} cy={y} r={14 * u} fill="transparent" />
          <circle cx={x} cy={y} r={6 * u} fill={fill} stroke="#334155" strokeWidth={1.2 * u} />
        </g>
      );
    }
    // Cụm đảo: các chấm nhỏ + vòng bấm bao quanh
    const xy = s.at.map(px);
    const cx = xy.reduce((t, p) => t + p[0], 0) / xy.length;
    const cy = xy.reduce((t, p) => t + p[1], 0) / xy.length;
    const rad = Math.max(...xy.map(([x, y]) => Math.hypot(x - cx, y - cy))) + 7 * u;
    return (
      <g onClick={common.onClick} className={common.className}>
        <circle cx={cx} cy={cy} r={rad} fill={fill} fillOpacity={0.35} stroke="#475569" strokeWidth={0.8 * u} strokeDasharray={`${3 * u} ${2 * u}`} />
        {xy.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.2 * u} fill="#b45309" />
        ))}
      </g>
    );
  };

  const text = (key: string, [x, y]: [number, number], s: string, bold = true) => (
    <text
      key={key}
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={11.5 * u}
      fontWeight={bold ? 800 : 600}
      fill="#1e293b"
      stroke="#ffffff"
      strokeWidth={3 * u}
      paintOrder="stroke"
      pointerEvents="none"
    >
      {s}
    </text>
  );

  const regions = base.regions.map((r) => ({ r, ...state(r) }));

  return (
    <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} xmlns="http://www.w3.org/2000/svg" className={`h-auto w-full select-none ${className}`} role="img" aria-label="Bản đồ">
      <defs>
        <clipPath id={`${uid}-vn`}>
          <polygon points={VN_POLY} />
        </clipPath>
        <clipPath id={`${uid}-vn-cam`}>
          <polygon points={VN_POLY} />
          <polygon points={CAM_POLY} />
        </clipPath>
      </defs>
      <rect x={vx} y={vy} width={vw} height={vh} fill="#bae6fd" />
      {base.land.map((l, i) => (
        <polygon key={i} points={l.points} fill={l.fill ?? LAND} stroke="#ffffff" strokeWidth={0.8 * u} />
      ))}
      {regions.map(({ r, fill, clickable }) => (
        <g key={r.name}>{shape(r, fill, clickable)}</g>
      ))}
      {/* Viền phần đất liền Việt Nam */}
      <polygon points={VN_POLY} fill="none" stroke="#92400e" strokeWidth={1.1 * u} pointerEvents="none" />
      {base.land.map((l, i) => l.name && l.label && text(`l${i}`, px(l.label), l.name, false))}
      {regions.map(({ r, label }) => label && text(r.name, px(r.label), r.name))}
    </svg>
  );
}

/** Khám phá bản đồ (tab Học thuộc môn Lịch sử và Địa lí): chọn lớp, bấm vùng xem tên + ghi chú */
export function MapExplorer({ onPractice, count }: { onPractice: () => void; count: number }) {
  const [layer, setLayer] = useState<MapLayer>('now');
  const [showAll, setShowAll] = useState(true);
  const [picked, setPicked] = useState<string | null>(null);
  const region = picked ? MAP_LAYERS[layer].regions.find((r) => r.name === picked) : undefined;

  return (
    <section className="card space-y-3 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-display text-2xl font-extrabold text-violet-600">🗺️ Bản đồ</h3>
        <div className="flex w-full gap-2 sm:ml-auto sm:w-auto">
          <button onClick={() => setShowAll((s) => !s)} className="btn btn-white flex-1 whitespace-nowrap px-3 py-1.5 text-sm sm:flex-none sm:text-base">
            {showAll ? '🙈 Che tên' : '👀 Hiện tên'}
          </button>
          <button onClick={onPractice} className="btn flex-1 whitespace-nowrap border-violet-700 bg-violet-500 px-3 py-1.5 text-sm text-white hover:bg-violet-400 sm:flex-none sm:text-base">
            🎯 Luyện bản đồ · {count}
          </button>
        </div>
      </div>
      <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 [&>*]:shrink-0">
        {MAP_LAYER_LIST.map((l) => (
          <button
            key={l.id}
            onClick={() => {
              setLayer(l.id);
              setPicked(null);
            }}
            className={`chip border-2 text-sm ${layer === l.id ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-slate-200 bg-white text-slate-500'}`}
          >
            {l.name}
          </button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-[minmax(0,26rem)_1fr] md:items-start">
        <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border-2 border-slate-100">
          <VnMap layer={layer} showAll={showAll} picked={picked} onExplore={(n) => setPicked((p) => (p === n ? null : n))} />
        </div>
        {region && (
          <div className="rounded-2xl border-2 border-violet-200 bg-violet-50 p-3 animate-pop">
            <p className="font-display text-xl font-extrabold text-violet-700">{region.name}</p>
            {region.note && <p className="mt-1 text-slate-700">{region.note}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
