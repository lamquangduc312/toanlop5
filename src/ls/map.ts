/**
 * Bản đồ Việt Nam giản lược cho môn Lịch sử và Địa lí (vẽ tay theo kinh độ / vĩ độ gần đúng – chỉ để bé nhớ vị trí).
 * Câu trắc nghiệm có `map: '<lớp>'` → phương án = tên vùng trên bản đồ, bé bấm thẳng vào vùng (components/VnMap.tsx).
 * Ba lớp bản đồ:
 *  - 'now'    : các nước láng giềng, biển, quần đảo
 *  - 'xua'    : vùng của Văn Lang – Âu Lạc, Chăm-pa, Phù Nam
 *  - 'kinh-do': phóng to Bắc Bộ – Phong Châu, Hoa Lư, Thăng Long, sông Bạch Đằng
 */

export type MapLayer = 'now' | 'xua' | 'kinh-do';

type LL = [number, number]; // [kinh độ, vĩ độ]

/** Chiếu kinh độ / vĩ độ sang toạ độ SVG (1 độ = K đơn vị) */
const K = 30;
const LON0 = 100;
const LAT0 = 24;
export const px = ([lon, lat]: LL): [number, number] => [Math.round((lon - LON0) * K * 10) / 10, Math.round((LAT0 - lat) * K * 10) / 10];
const pts = (list: LL[]) => list.map((p) => px(p).join(',')).join(' ');

// ----- Đường biên của Việt Nam (theo chiều kim đồng hồ) -----
const NORTH: LL[] = [
  [102.14, 22.4], [102.5, 22.75], [103.0, 22.55], [103.6, 22.75], [104.1, 22.8], [104.8, 22.9], [105.32, 23.39],
  [106.0, 22.95], [106.7, 22.85], [106.65, 22.35], [107.4, 21.8], [108.0, 21.55],
];
const COAST: LL[] = [
  [107.6, 21.25], [107.0, 20.95], [106.75, 20.7], [106.5, 20.3], [106.0, 19.95], [105.8, 19.3], [105.7, 18.85], [106.1, 18.35],
  [106.5, 17.8], [106.9, 17.2], [107.3, 16.8], [107.8, 16.35], [108.25, 16.05], [108.65, 15.45], [108.9, 15.0], [109.1, 14.2],
  [109.3, 13.5], [109.2, 12.7], [109.2, 12.2], [109.0, 11.6], [108.7, 11.2], [108.1, 10.9], [107.6, 10.5], [107.1, 10.35],
  [106.75, 10.1], [106.6, 9.6], [106.2, 9.3], [105.5, 8.9], [105.1, 8.6], [104.75, 8.6], [104.85, 9.3], [104.85, 9.9],
];
const CAM: LL[] = [
  [104.5, 10.4], [105.0, 10.9], [105.6, 10.95], [106.2, 11.0], [106.0, 11.5], [106.4, 11.95], [106.9, 12.2], [107.4, 12.25],
  [107.6, 12.9], [107.5, 13.8], [107.55, 14.7],
];
const LAOS: LL[] = [
  [107.4, 15.3], [107.2, 16.0], [106.8, 16.4], [106.6, 16.6], [106.3, 17.1], [106.0, 17.5], [105.6, 18.0], [105.2, 18.6],
  [104.6, 18.9], [104.0, 19.3], [104.5, 19.6], [104.4, 20.3], [104.0, 20.7], [103.2, 20.8], [102.9, 21.2], [102.6, 21.7], [102.15, 21.9],
];
const rev = (a: LL[]) => [...a].reverse();

const VN: LL[] = [...NORTH, ...COAST, ...CAM, ...LAOS];
const LAOS_WEST: LL[] = [
  [101.75, 22.45], [101.2, 21.4], [100.5, 21.4], [100.1, 20.4], [101.2, 19.6], [101.0, 17.6], [102.6, 17.9], [104.0, 17.4],
  [104.8, 16.5], [105.6, 15.3], [105.6, 14.1],
];
const CHINA: LL[] = [
  [100, 24], [116, 24], [116, 22.8], [114, 22.3], [113, 22.0], [111.5, 21.5], [110.5, 21.2], [110.3, 20.3], [109.9, 20.4],
  [109.7, 21.5], [108.5, 21.6], ...rev(NORTH), [101.75, 22.45], [101.2, 21.4], [100.5, 21.4], [100, 21.4],
];
const HAINAN: LL[] = [[108.6, 19.1], [108.7, 18.5], [109.5, 18.2], [110.5, 18.7], [111.0, 19.6], [110.6, 20.1], [109.6, 20.0], [108.9, 19.6]];
const LAO: LL[] = [[107.55, 14.7], ...LAOS, [102.14, 22.4], ...LAOS_WEST, [106.0, 14.0], [107.0, 14.4]];
const CAMBODIA: LL[] = [
  [105.6, 14.1], [106.0, 14.0], [107.0, 14.4], ...rev(CAM), [104.0, 10.5], [103.5, 10.6], [103.1, 11.1], [102.9, 11.65], [102.35, 13.6], [103.0, 14.4],
];
const THAILAND: LL[] = [
  [100, 21.4], ...LAOS_WEST.slice(2), [103.0, 14.4], [102.35, 13.6], [102.9, 11.65], [102.3, 12.2], [101.0, 12.7], [100.9, 13.4],
  [100.5, 13.5], [100.1, 13.2], [100, 12.5],
];
const GULF: LL[] = [
  [100.1, 13.2], [100.5, 13.5], [100.9, 13.4], [101.0, 12.7], [102.3, 12.2], [102.9, 11.65], [103.1, 11.1], [103.5, 10.6],
  [104.0, 10.5], [104.5, 10.4], [104.85, 9.9], [104.85, 9.3], [104.75, 8.6], [103.0, 7.5], [100.3, 7.5], [100, 8.5], [100, 12.5],
];
const PHU_QUOC: LL[] = [[103.85, 10.45], [104.05, 10.4], [104.1, 10.1], [103.95, 10.0], [103.85, 10.2]];

/** Một vùng bấm được trên bản đồ */
export interface MapRegion {
  /** Tên vùng = chữ trên phương án trắc nghiệm */
  name: string;
  /** Hình: đa giác, cụm đảo (nhiều chấm) hoặc một điểm */
  shape: { kind: 'poly'; points: string[] } | { kind: 'clip'; clip: 'vn' | 'vn-cam'; lat: [number, number] } | { kind: 'dots'; at: LL[] } | { kind: 'point'; at: LL };
  /** Vị trí chữ tên vùng */
  label: LL;
  /** Ghi chú ngắn khi bé bấm xem (chế độ khám phá) */
  note?: string;
  /** Màu nền (lớp Tailwind không dùng được trong SVG → mã màu) */
  fill: string;
  sea?: boolean;
}

/** Hình nền (không bấm được) của từng lớp */
export interface MapBase {
  viewBox: [number, number, number, number];
  /** Đa giác đất liền tô nền xám (không bấm) */
  land: { points: string; name?: string; label?: LL; fill?: string }[];
  regions: MapRegion[];
}

const LAND = '#e2e8f0';
const VN_FILL = '#fde68a';

const POLY = {
  vn: pts(VN),
  china: pts(CHINA),
  hainan: pts(HAINAN),
  lao: pts(LAO),
  cam: pts(CAMBODIA),
  thai: pts(THAILAND),
  gulf: pts(GULF),
  phuQuoc: pts(PHU_QUOC),
};
export const VN_POLY = POLY.vn;
export const CAM_POLY = POLY.cam;

const HOANG_SA: LL[] = [[111.2, 16.9], [111.6, 16.5], [112.0, 16.8], [111.8, 16.2], [112.3, 16.4], [111.4, 16.2]];
const TRUONG_SA: LL[] = [[112.8, 10.3], [113.3, 9.8], [114.0, 10.5], [114.3, 9.5], [113.6, 9.0], [114.6, 10.1], [113.1, 8.9], [114.4, 10.9]];

export const MAP_LAYERS: Record<MapLayer, MapBase> = {
  now: {
    viewBox: [0, 0, 480, 495],
    land: [],
    regions: [
      { name: 'Biển Đông', shape: { kind: 'poly', points: [pts([[100, 24], [116, 24], [116, 7.5], [100, 7.5]])] }, label: [111.6, 13.6], note: 'Vùng biển nước ta thuộc Biển Đông', fill: '#bae6fd', sea: true },
      { name: 'Vịnh Thái Lan', shape: { kind: 'poly', points: [POLY.gulf] }, label: [102.2, 9.4], fill: '#a5f3fc', sea: true },
      { name: 'Trung Quốc', shape: { kind: 'poly', points: [POLY.china, POLY.hainan] }, label: [106.5, 23.6], note: 'Giáp phía bắc nước ta', fill: '#fecaca' },
      { name: 'Lào', shape: { kind: 'poly', points: [POLY.lao] }, label: [102.9, 19.2], note: 'Giáp phía tây nước ta', fill: '#bbf7d0' },
      { name: 'Cam-pu-chia', shape: { kind: 'poly', points: [POLY.cam] }, label: [104.8, 12.6], note: 'Giáp phía tây nam nước ta', fill: '#ddd6fe' },
      { name: 'Thái Lan', shape: { kind: 'poly', points: [POLY.thai] }, label: [101.6, 15.6], note: 'Không giáp phần đất liền nước ta', fill: '#fbcfe8' },
      { name: 'Việt Nam', shape: { kind: 'poly', points: [POLY.vn] }, label: [105.0, 21.5], note: 'Đông Nam Á · giáp Trung Quốc, Lào, Cam-pu-chia và Biển Đông', fill: VN_FILL },
      { name: 'Phú Quốc', shape: { kind: 'poly', points: [POLY.phuQuoc] }, label: [103.3, 10.6], note: 'Đảo lớn nhất nước ta', fill: VN_FILL },
      { name: 'Côn Đảo', shape: { kind: 'point', at: [106.6, 8.68] }, label: [106.6, 8.1], fill: VN_FILL },
      { name: 'Hoàng Sa', shape: { kind: 'dots', at: HOANG_SA }, label: [111.8, 17.6], note: 'Quần đảo lớn · Đội Hoàng Sa', fill: VN_FILL },
      { name: 'Trường Sa', shape: { kind: 'dots', at: TRUONG_SA }, label: [113.8, 11.8], note: 'Quần đảo lớn', fill: VN_FILL },
    ],
  },
  xua: {
    viewBox: [0, 0, 330, 495],
    land: [
      { points: POLY.china, name: 'Trung Quốc', label: [106.5, 23.6] },
      { points: POLY.hainan },
      { points: POLY.lao },
      { points: POLY.cam },
      { points: POLY.thai },
    ],
    regions: [
      { name: 'Văn Lang – Âu Lạc', shape: { kind: 'clip', clip: 'vn', lat: [17.8, 24] }, label: [105.2, 21.4], note: 'Bắc Bộ, Bắc Trung Bộ · kinh đô Phong Châu, Cổ Loa', fill: '#fde68a' },
      { name: 'Chăm-pa', shape: { kind: 'clip', clip: 'vn', lat: [11.3, 17.8] }, label: [108.1, 14.2], note: 'Miền Trung · đền tháp Chăm-pa', fill: '#fecaca' },
      { name: 'Phù Nam', shape: { kind: 'clip', clip: 'vn-cam', lat: [7.5, 11.3] }, label: [105.6, 9.7], note: 'Nam Bộ · thế kỉ I – VII', fill: '#bbf7d0' },
    ],
  },
  'kinh-do': {
    viewBox: [108, 33, 138, 105],
    land: [
      { points: POLY.china, name: 'Trung Quốc', label: [106.0, 22.75] },
      { points: POLY.lao, name: 'Lào', label: [103.95, 20.0] },
      { points: POLY.vn, fill: VN_FILL },
    ],
    regions: [
      { name: 'Phong Châu (Phú Thọ)', shape: { kind: 'point', at: [105.4, 21.32] }, label: [105.3, 21.58], note: 'Kinh đô nước Văn Lang', fill: '#f59e0b' },
      { name: 'Thăng Long (Hà Nội)', shape: { kind: 'point', at: [105.85, 21.03] }, label: [105.3, 20.85], note: 'Đại La → Thăng Long (năm 1010)', fill: '#ef4444' },
      { name: 'Hoa Lư (Ninh Bình)', shape: { kind: 'point', at: [105.9, 20.28] }, label: [105.9, 20.05], note: 'Kinh đô cũ – dời đi năm 1010', fill: '#8b5cf6' },
      { name: 'Sông Bạch Đằng', shape: { kind: 'point', at: [106.78, 20.88] }, label: [107.35, 20.62], note: 'Chiến thắng quân Nam Hán năm 938', fill: '#0ea5e9' },
    ],
  },
};

export const MAP_LAYER_LIST: { id: MapLayer; name: string }[] = [
  { id: 'now', name: '🌏 Nước láng giềng · biển đảo' },
  { id: 'xua', name: '🏺 Quốc gia đầu tiên' },
  { id: 'kinh-do', name: '🏯 Kinh đô · Bạch Đằng' },
];

/** Tên vùng bấm được của một lớp (npm run check: phương án câu bản đồ phải là tên vùng) */
export const regionNames = (layer: MapLayer) => MAP_LAYERS[layer].regions.map((r) => r.name);

export { LAND };
