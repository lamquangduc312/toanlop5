/**
 * Hình vẽ cho câu hỏi và sổ tay công thức (chuỗi SVG, vẽ lại theo đề gốc).
 * Câu hỏi dùng: figure: '<mã hình>'. Mã hình phải có trong FIGURES (npm run check kiểm tra).
 */

const INK = '#334155';
const SHADE = '#fdba74'; // phần tô đậm
const LIGHT = '#bae6fd'; // nền hình
const GREEN = '#bbf7d0';

type P = [number, number];

const svg = (w: number, h: number, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Nunito, Arial, sans-serif" font-size="15" font-weight="700" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;

const text = (x: number, y: number, s: string, anchor: 'start' | 'middle' | 'end' = 'middle', color = INK) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" stroke="none" fill="${color}">${s}</text>`;

const poly = (pts: P[], fill = 'none', extra = '') =>
  `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" ${extra}/>`;

const line = (a: P, b: P, dashed = false) =>
  `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${dashed ? ' stroke-dasharray="6 5"' : ''}/>`;

const dot = ([x, y]: P) => `<circle cx="${x}" cy="${y}" r="3" fill="${INK}" stroke="none"/>`;

/** Kí hiệu góc vuông tại p, hai cạnh đi theo hướng (dx1,dy1) và (dx2,dy2) */
const right = ([x, y]: P, [dx1, dy1]: P, [dx2, dy2]: P, s = 10) =>
  `<path d="M${x + dx1 * s} ${y + dy1 * s} L${x + (dx1 + dx2) * s} ${y + (dy1 + dy2) * s} L${x + dx2 * s} ${y + dy2 * s}" stroke-width="1.5"/>`;

/** Vạch đánh dấu hai đoạn bằng nhau (vạch nhỏ vuông góc với đoạn ab, ở trung điểm) */
const tick = (a: P, b: P, n = 1) => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / len;
  const uy = (b[1] - a[1]) / len;
  let out = '';
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    const cx = mx + ux * off;
    const cy = my + uy * off;
    out += `<line x1="${cx - uy * 6}" y1="${cy + ux * 6}" x2="${cx + uy * 6}" y2="${cy - ux * 6}" stroke-width="1.5"/>`;
  }
  return out;
};

/** Lưới ô vuông (hình khai triển): cells = [hàng, cột], nhãn tuỳ chọn trong ô */
const cells = (ox: number, oy: number, size: number, list: [number, number, string?][]) =>
  list
    .map(
      ([r, c, label]) =>
        `<rect x="${ox + c * size}" y="${oy + r * size}" width="${size}" height="${size}" fill="#fff"/>` +
        (label ? text(ox + c * size + size / 2, oy + r * size + size / 2 + 5, label) : ''),
    )
    .join('');

// ---------- Hình dùng lại được (có / không có số đo) ----------

function hinhChuNhatNuaTron(dai?: string, rong?: string) {
  return svg(
    310,
    165,
    `<path d="M50 15 L230 15 A60 60 0 0 1 230 135 L50 135 Z" fill="${SHADE}"/>` +
      line([230, 15], [230, 135], true) +
      (rong ? text(42, 80, rong, 'end') : '') +
      (dai ? text(140, 156, dai) : ''),
  );
}

function hinhVuongTronNoiTiep(canh?: string) {
  return svg(
    190,
    195,
    `<rect x="15" y="15" width="160" height="160" fill="${SHADE}"/><circle cx="95" cy="95" r="80" fill="#fff"/>` +
      (canh ? text(95, 192, canh) : ''),
  );
}

function hinhVuongBonPhanTu(canh?: string) {
  const q = (d: string) => `<path d="${d}" fill="#fff"/>`;
  return svg(
    200,
    205,
    `<rect x="20" y="20" width="160" height="160" fill="${SHADE}"/>` +
      q('M20 20 L100 20 A80 80 0 0 1 20 100 Z') +
      q('M180 20 L180 100 A80 80 0 0 1 100 20 Z') +
      q('M180 180 L100 180 A80 80 0 0 1 180 100 Z') +
      q('M20 180 L20 100 A80 80 0 0 1 100 180 Z') +
      (canh ? text(100, 200, canh) : ''),
  );
}

function vanhKhan(r?: string, rong?: string) {
  return svg(
    220,
    220,
    `<circle cx="110" cy="110" r="100" fill="#cbd5e1"/><circle cx="110" cy="110" r="60" fill="#fff"/>` +
      dot([110, 110]) +
      text(104, 104, 'O', 'end') +
      `<line x1="110" y1="110" x2="210" y2="110" stroke="#ea580c"/>` +
      `<line x1="170" y1="104" x2="170" y2="116" stroke="#ea580c"/>` +
      (r ? text(140, 128, r) : '') +
      (rong ? text(190, 128, rong) : ''),
  );
}

function hcnHaiTron(dai?: string, rong?: string) {
  return svg(
    310,
    165,
    `<rect x="50" y="15" width="240" height="120" fill="${SHADE}"/>` +
      `<circle cx="110" cy="75" r="60" fill="#fff"/><circle cx="230" cy="75" r="60" fill="#fff"/>` +
      (rong ? text(44, 80, rong, 'end') : '') +
      (dai ? text(170, 156, dai) : ''),
  );
}

function hcnDMN(dai?: string, rong?: string) {
  const A: P = [60, 20];
  const B: P = [276, 20];
  const C: P = [276, 140];
  const D: P = [60, 140];
  const M: P = [168, 20];
  const N: P = [276, 80];
  return svg(
    305,
    170,
    poly([A, B, C, D], '#fff') +
      poly([D, M, N], SHADE) +
      dot(M) +
      dot(N) +
      text(A[0] - 6, A[1], 'A', 'end') +
      text(B[0] + 6, B[1], 'B', 'start') +
      text(C[0] + 6, C[1] + 6, 'C', 'start') +
      text(D[0] - 6, D[1] + 6, 'D', 'end') +
      text(M[0], M[1] - 6, 'M') +
      text(N[0] + 6, N[1] + 5, 'N', 'start') +
      (rong ? text(52, 85, rong, 'end') : '') +
      (dai ? text(168, 160, dai) : ''),
  );
}

function thangNoiAC() {
  const A: P = [100, 25];
  const B: P = [170, 25];
  const C: P = [240, 135];
  const D: P = [30, 135];
  return svg(
    270,
    160,
    poly([A, B, C], LIGHT) +
      poly([A, C, D], SHADE) +
      text(A[0] - 6, A[1] - 6, 'A', 'end') +
      text(B[0] + 6, B[1] - 6, 'B', 'start') +
      text(C[0] + 6, C[1] + 16, 'C', 'start') +
      text(D[0] - 6, D[1] + 16, 'D', 'end'),
  );
}

function trungDiemBC() {
  const A: P = [110, 20];
  const B: P = [20, 140];
  const C: P = [240, 140];
  const M: P = [130, 140];
  return svg(
    260,
    165,
    poly([A, B, M], LIGHT) +
      poly([A, M, C], SHADE) +
      tick(B, M) +
      tick(M, C) +
      text(A[0], A[1] - 6, 'A') +
      text(B[0] - 4, B[1] + 18, 'B') +
      text(M[0], M[1] + 18, 'M') +
      text(C[0] + 4, C[1] + 18, 'C'),
  );
}

function tamGiacDE() {
  const A: P = [130, 22];
  const B: P = [20, 150];
  const C: P = [240, 150];
  const D: P = [75, 86];
  const E: P = [167, 65];
  return svg(
    260,
    175,
    poly([A, B, C], '#fff') +
      poly([A, D, E], SHADE) +
      line(B, E, true) +
      dot(D) +
      dot(E) +
      text(A[0], A[1] - 6, 'A') +
      text(B[0] - 4, B[1] + 18, 'B') +
      text(C[0] + 4, C[1] + 18, 'C') +
      text(D[0] - 8, D[1] + 4, 'D', 'end') +
      text(E[0] + 8, E[1] + 4, 'E', 'start'),
  );
}

function tiSoChungCao() {
  const A: P = [90, 20];
  const B: P = [20, 140];
  const M: P = [120, 140];
  const C: P = [250, 140];
  const H: P = [90, 140];
  return svg(
    270,
    170,
    poly([A, B, M], LIGHT) +
      poly([A, M, C], SHADE) +
      line(A, H, true) +
      right(H, [1, 0], [0, -1], 8) +
      text(98, 95, 'h', 'start', '#ea580c') +
      text(A[0], A[1] - 6, 'A') +
      text(B[0] - 4, B[1] + 18, 'B') +
      text(M[0], M[1] + 18, 'M') +
      text(C[0] + 4, C[1] + 18, 'C') +
      text(55, 160, 'a₁', 'middle', '#0369a1') +
      text(185, 160, 'a₂', 'middle', '#ea580c'),
  );
}

function hopChuNhat(a = 'a', b = 'b', c = 'c') {
  return svg(
    270,
    185,
    poly([[20, 60], [70, 25], [230, 25], [180, 60]], GREEN) +
      poly([[180, 60], [230, 25], [230, 125], [180, 160]], SHADE) +
      `<rect x="20" y="60" width="160" height="100" fill="${LIGHT}"/>` +
      // cạnh khuất (nét đứt) vẽ sau cùng để nhìn xuyên qua các mặt
      line([20, 160], [70, 125], true) +
      line([70, 125], [230, 125], true) +
      line([70, 125], [70, 25], true) +
      text(100, 180, a) +
      text(216, 155, b, 'start', '#c2410c') +
      text(240, 80, c, 'start', '#c2410c'),
  );
}

function lapPhuong(a = 'a') {
  return svg(
    220,
    185,
    poly([[30, 55], [75, 20], [185, 20], [140, 55]], GREEN) +
      poly([[140, 55], [185, 20], [185, 130], [140, 165]], SHADE) +
      `<rect x="30" y="55" width="110" height="110" fill="${LIGHT}"/>` +
      line([30, 165], [75, 130], true) +
      line([75, 130], [185, 130], true) +
      line([75, 130], [75, 20], true) +
      text(85, 182, a) +
      text(170, 160, a, 'start', '#c2410c') +
      text(193, 80, a, 'start', '#c2410c'),
  );
}

// ---------- Danh sách hình ----------

export const FIGURES: Record<string, string> = {
  // ===== Buổi 23 – bài trên lớp =====
  'b23-keo-dai-day': (() => {
    const A: P = [70, 20];
    const B: P = [20, 150];
    const C: P = [200, 150];
    const D: P = [250, 150];
    return svg(
      280,
      180,
      poly([A, B, C], LIGHT) +
        poly([A, C, D], SHADE) +
        text(A[0], A[1] - 6, 'A') +
        text(B[0], B[1] + 18, 'B') +
        text(C[0], C[1] + 18, 'C') +
        text(D[0], D[1] + 18, 'D') +
        text(110, 170, '36 m', 'middle', '#0369a1') +
        text(225, 170, '6 m', 'middle', '#c2410c'),
    );
  })(),
  'b23-thang-vuong': (() => {
    const A: P = [60, 30];
    const B: P = [180, 30];
    const C: P = [260, 130];
    const D: P = [60, 130];
    const H: P = [180, 130];
    return svg(
      290,
      170,
      poly([A, B, C, D], LIGHT) +
        poly([B, H, C], SHADE) +
        line(B, H, true) +
        right(A, [1, 0], [0, 1]) +
        right(D, [1, 0], [0, -1]) +
        right(H, [1, 0], [0, -1]) +
        text(A[0] - 6, A[1] - 6, 'A', 'end') +
        text(B[0] + 6, B[1] - 6, 'B', 'start') +
        text(C[0] + 6, C[1] + 6, 'C', 'start') +
        text(D[0] - 6, D[1] + 12, 'D', 'end') +
        text(H[0], H[1] + 18, 'H') +
        text(120, 22, '6 cm') +
        text(52, 85, '5 cm', 'end') +
        text(120, 150, '6 cm') +
        text(220, 150, '4 cm'),
    );
  })(),
  'b23-loi-di': vanhKhan('6 m', '4 m'),
  'b23-bon-phan-tu': hinhVuongBonPhanTu('8 cm'),
  'b23-khai-trien': svg(
    300,
    205,
    cells(20, 10, 22, [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2]]) +
      text(64, 96, 'Hình A') +
      cells(170, 10, 22, [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [1, 3]]) +
      text(214, 96, 'Hình B') +
      cells(20, 115, 22, [[0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [1, 4]]) +
      text(75, 196, 'Hình C') +
      cells(165, 115, 22, [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4]]) +
      text(220, 196, 'Hình D'),
  ),

  // ===== Buổi 23 – bài tập về nhà =====
  'btvn23-abm': (() => {
    const A: P = [90, 20];
    const B: P = [20, 130];
    const M: P = [110, 130];
    const C: P = [260, 130];
    return svg(
      280,
      165,
      poly([A, B, C], '#fff') +
        line(A, M) +
        dot(M) +
        text(A[0], A[1] - 6, 'A') +
        text(B[0] - 6, B[1] + 5, 'B', 'end') +
        text(C[0] + 6, C[1] + 5, 'C', 'start') +
        text(M[0], M[1] + 18, 'M') +
        text(65, 152, '6 cm') +
        text(185, 152, '10 cm'),
    );
  })(),
  'btvn23-dmn': hcnDMN('18 cm', '10 cm'),
  'btvn23-hai-tron': hcnHaiTron('20 cm', '10 cm'),
  'btvn23-khai-trien-so': svg(
    200,
    140,
    cells(20, 10, 40, [[0, 1, '1'], [1, 0, '2'], [1, 1, '3'], [1, 2, '4'], [1, 3, '5'], [2, 1, '6']]),
  ),
  'btvn23-san-khau': hinhChuNhatNuaTron('12 m', '8 m'),
  'btvn23-thang-noi-ac': thangNoiAC(),

  // ===== Đề luyện cuối kì I – TH Đại Kim =====
  'dk1-quat': svg(
    280,
    165,
    `<path d="M20 130 A120 120 0 0 1 260 130 L200 130 A60 60 0 0 0 80 130 Z" fill="#94a3b8"/>` +
      `<path d="M80 130 A60 60 0 0 1 200 130 Z" fill="#fff"/>` +
      [0, 30, 60, 90, 120, 150, 180]
        .map((deg) => {
          const a = (deg * Math.PI) / 180;
          return line([140, 130], [140 + 120 * Math.cos(a), 130 - 120 * Math.sin(a)]);
        })
        .join('') +
      `<line x1="140" y1="145" x2="260" y2="145" stroke="#ea580c"/>` +
      `<line x1="200" y1="139" x2="200" y2="151" stroke="#ea580c"/>` +
      text(170, 162, '2 cm', 'middle', '#c2410c') +
      text(230, 162, '2 cm', 'middle', '#c2410c'),
  ),
  'dk1-ngoi-sao': hinhVuongBonPhanTu('30 cm'),
  'dk2-edc': (() => {
    const A: P = [30, 25];
    const E: P = [90, 25];
    const B: P = [255, 25];
    const C: P = [255, 125];
    const D: P = [30, 125];
    return svg(
      300,
      160,
      poly([A, B, C, D], '#fff') +
        poly([E, D, C], SHADE) +
        text(A[0], A[1] - 8, 'A') +
        text(E[0], E[1] - 8, 'E') +
        text(B[0], B[1] - 8, 'B') +
        text(C[0] + 8, C[1] + 6, 'C', 'start') +
        text(D[0] - 8, D[1] + 6, 'D', 'end') +
        text(263, 80, '4 cm', 'start') +
        text(142, 148, '7,5 cm'),
    );
  })(),
  'dk3-tham-robot': svg(
    320,
    150,
    `<path d="M70 20 L250 20 A50 50 0 0 1 250 120 L70 120 A50 50 0 0 1 70 20 Z" fill="${LIGHT}"/>` +
      line([70, 20], [70, 120], true) +
      line([250, 20], [250, 120], true) +
      text(160, 75, 'Hình chữ nhật') +
      text(160, 142, '40 cm') +
      text(62, 75, '20 cm', 'end') +
      dot([250, 70]) +
      `<line x1="250" y1="70" x2="300" y2="70" stroke="#ea580c"/>` +
      text(275, 64, '10 cm', 'middle', '#c2410c'),
  ),
  'dk4-hcn-to-dam': svg(
    300,
    150,
    `<rect x="20" y="30" width="240" height="80" fill="#fff"/>` +
      poly([[20, 110], [160, 110], [260, 30]], '#475569') +
      text(140, 22, '12 cm') +
      text(268, 75, '4 cm', 'start') +
      `<line x1="160" y1="122" x2="260" y2="122" stroke="#ea580c"/>` +
      text(210, 142, '5 cm', 'middle', '#c2410c'),
  ),
  'dk4-tron-tam-giac': (() => {
    const O: P = [130, 120];
    const B: P = [30, 120];
    const C: P = [230, 120];
    const H: P = [70, 120];
    const A: P = [70, 40];
    return svg(
      260,
      240,
      `<circle cx="130" cy="120" r="100" fill="#fff"/>` +
        poly([A, B, C], LIGHT) +
        line(A, H, true) +
        right(H, [1, 0], [0, -1], 8) +
        dot(O) +
        text(A[0], A[1] - 8, 'A') +
        text(B[0] - 8, B[1] + 5, 'B', 'end') +
        text(C[0] + 8, C[1] + 5, 'C', 'start') +
        text(H[0], H[1] + 18, 'H') +
        text(O[0], O[1] + 18, 'O'),
    );
  })(),
  'dk5-duong-cao': (() => {
    const A: P = [150, 20];
    const B: P = [40, 150];
    const C: P = [250, 150];
    const K: P = [127.6, 46.4];
    return svg(
      290,
      180,
      poly([A, B, C], LIGHT) +
        line(C, K) +
        right(K, [0.646, -0.763], [0.763, 0.646], 9) +
        text(A[0], A[1] - 6, 'A') +
        text(B[0] - 6, B[1] + 16, 'B', 'end') +
        text(C[0] + 6, C[1] + 16, 'C', 'start') +
        text(K[0] - 8, K[1] + 2, 'K', 'end'),
    );
  })(),
  'dk6-thang-vuong': svg(
    300,
    150,
    poly([[40, 30], [100, 30], [250, 120], [40, 120]], '#94a3b8') +
      right([40, 30], [1, 0], [0, 1]) +
      right([40, 120], [1, 0], [0, -1]) +
      text(70, 22, '2 cm') +
      text(32, 80, '3 cm', 'end') +
      text(145, 142, '7 cm'),
  ),
  'dk6-hinh-h': svg(
    160,
    160,
    `<path d="M30 25 L130 25 A50 50 0 0 1 30 25 Z" fill="${LIGHT}"/>` +
      `<path d="M30 125 A50 50 0 0 1 130 125 Z" fill="${LIGHT}"/>` +
      dot([80, 25]) +
      dot([80, 125]) +
      text(80, 18, '4 cm', 'middle', '#c2410c') +
      text(80, 145, '4 cm', 'middle', '#c2410c'),
  ),
  'dk6-trai-tim': svg(
    260,
    200,
    `<path d="M30 80 A40 40 0 0 1 110 80 A60 60 0 0 1 230 80 A100 100 0 0 1 30 80 Z" fill="none" stroke="#0284c7" stroke-width="3"/>` +
      line([30, 80], [230, 80], true) +
      dot([110, 80]) +
      text(110, 100, 'A') +
      `<line x1="30" y1="70" x2="70" y2="70" stroke="#ea580c" stroke-width="1.5"/>` +
      text(50, 64, '2 cm', 'middle', '#c2410c') +
      `<line x1="110" y1="70" x2="170" y2="70" stroke="#ea580c" stroke-width="1.5"/>` +
      text(140, 64, '3 cm', 'middle', '#c2410c'),
  ),
  'dk9-tam-giac-tu': svg(
    220,
    190,
    poly([[40, 20], [110, 140], [200, 170]], LIGHT) +
      text(40, 14, 'B') +
      text(100, 152, 'C', 'end') +
      text(205, 185, 'A', 'start'),
  ),
  'dk9-bong-hoa': svg(
    200,
    200,
    `<path d="M60 60 A40 40 0 0 1 140 60 A40 40 0 0 1 140 140 A40 40 0 0 1 60 140 A40 40 0 0 1 60 60 Z" fill="${LIGHT}" stroke-width="3"/>` +
      `<rect x="60" y="60" width="80" height="80" stroke-dasharray="6 5" stroke-width="1.5"/>` +
      text(100, 78, '7 cm'),
  ),
  'dk10-tam-giac-vuong': svg(
    220,
    170,
    poly([[30, 25], [170, 25], [170, 145]], LIGHT) +
      right([170, 25], [-1, 0], [0, 1]) +
      text(24, 20, 'A', 'end') +
      text(178, 20, 'B', 'start') +
      text(178, 160, 'C', 'start'),
  ),

  // ===== Hình chung cho câu luyện thêm =====
  // Phiếu ôn CK1 số 2 – câu 7: hình tròn (hai nửa hình tròn) tô đậm trong hình vuông cạnh 36 cm
  'pon2-vuong-tron': svg(
    230,
    190,
    `<rect x="15" y="15" width="160" height="160" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="95" cy="95" r="80" fill="${SHADE}" stroke="#334155" stroke-width="2"/>` +
      text(205, 100, '36 cm'),
  ),
  'vuong-tron-noi-tiep': hinhVuongTronNoiTiep(),
  'vuong-bon-phan-tu': hinhVuongBonPhanTu(),
  'hcn-nua-tron': hinhChuNhatNuaTron(),
  'hcn-hai-tron': hcnHaiTron(),
  'vanh-khan': vanhKhan(),
  'trung-diem-bc': trungDiemBC(),
  'tam-giac-d-e': tamGiacDE(),
  'ti-so-chung-cao': tiSoChungCao(),
  'thang-noi-ac': thangNoiAC(),
  'hcn-dmn': hcnDMN(),

  // ===== Hình minh hoạ cho sổ tay công thức =====
  'st-tam-giac': (() => {
    const A: P = [110, 20];
    const B: P = [20, 140];
    const C: P = [250, 140];
    const H: P = [110, 140];
    return svg(
      270,
      170,
      poly([A, B, C], LIGHT) +
        line(A, H, true) +
        right(H, [1, 0], [0, -1], 8) +
        text(A[0], A[1] - 6, 'A') +
        text(B[0] - 4, B[1] + 18, 'B') +
        text(C[0] + 4, C[1] + 18, 'C') +
        text(H[0], H[1] + 18, 'H') +
        text(118, 90, 'h', 'start', '#c2410c') +
        text(180, 162, 'đáy a', 'middle', '#0369a1'),
    );
  })(),
  'st-tam-giac-vuong': (() => {
    const A: P = [40, 140];
    const B: P = [40, 30];
    const C: P = [240, 140];
    return svg(
      270,
      170,
      poly([A, B, C], GREEN) +
        right(A, [1, 0], [0, -1]) +
        text(B[0], B[1] - 6, 'B') +
        text(A[0] - 6, A[1] + 16, 'A', 'end') +
        text(C[0] + 6, C[1] + 16, 'C', 'start') +
        text(30, 90, 'c', 'end', '#c2410c') +
        text(140, 162, 'b', 'middle', '#c2410c') +
        text(150, 75, 'cạnh huyền', 'start', '#64748b'),
    );
  })(),
  'st-hinh-thang': (() => {
    const A: P = [80, 25];
    const B: P = [190, 25];
    const C: P = [250, 135];
    const D: P = [20, 135];
    const H: P = [80, 135];
    return svg(
      270,
      165,
      poly([A, B, C, D], LIGHT) +
        line(A, H, true) +
        right(H, [1, 0], [0, -1], 8) +
        text(A[0] - 6, A[1] - 6, 'A', 'end') +
        text(B[0] + 6, B[1] - 6, 'B', 'start') +
        text(C[0] + 6, C[1] + 6, 'C', 'start') +
        text(D[0] - 6, D[1] + 6, 'D', 'end') +
        text(135, 18, 'đáy a', 'middle', '#0369a1') +
        text(135, 157, 'đáy b', 'middle', '#0369a1') +
        text(88, 88, 'h', 'start', '#c2410c'),
    );
  })(),
  'st-hinh-tron': svg(
    220,
    200,
    `<circle cx="110" cy="100" r="80" fill="#fed7aa"/>` +
      line([30, 100], [190, 100], true) +
      `<line x1="110" y1="100" x2="167" y2="44" stroke="#1e3a8a"/>` +
      dot([110, 100]) +
      text(110, 120, 'O') +
      text(70, 94, 'd', 'middle', '#c2410c') +
      text(130, 64, 'r', 'end', '#1e3a8a'),
  ),
  'st-hop-chu-nhat': hopChuNhat(),
  'st-lap-phuong': lapPhuong(),
  'tk-stem': svg(
    240,
    210,
    // Tâm (110,105), r=80. Khối 5: 50% (nửa trái, từ 12h ngược chiều tới 6h), Khối 3: 20% (72°), Khối 4: 30% (108°)
    `<path d="M110,105 L110,25 A80,80 0 0,0 110,185 Z" fill="#86efac"/>` +
      `<path d="M110,105 L110,25 A80,80 0 0,1 186,80 Z" fill="#7dd3fc"/>` +
      `<path d="M110,105 L186,80 A80,80 0 0,1 110,185 Z" fill="#fdba74"/>` +
      `<circle cx="110" cy="105" r="80" fill="none"/>` +
      text(68, 102, 'Khối 5') +
      text(68, 120, '50%') +
      text(142, 62, 'Khối 3') +
      text(142, 78, '20%') +
      text(146, 134, 'Khối 4') +
      text(146, 150, '30%'),
  ),
  'v6-canh-hoa': svg(
    240,
    140,
    // Hai hình vuông cạnh 90 (từ x=30..210, y=30..120), giao điểm trên M=(120,30)
    `<rect x="30" y="30" width="90" height="90" fill="#fff"/>` +
      `<rect x="120" y="30" width="90" height="90" fill="#fff"/>` +
      // Cánh hoa trái: cung tâm (120,120) từ (30,120)->(120,30) và cung tâm (30,30) từ (120,30)->(30,120)
      `<path d="M30,120 A90,90 0 0,1 120,30 A90,90 0 0,1 30,120 Z" fill="${GREEN}"/>` +
      // Cánh hoa phải: cung tâm (120,120) từ (120,30)->(210,120) và cung tâm (210,30) từ (210,120)->(120,30)
      `<path d="M120,30 A90,90 0 0,1 210,120 A90,90 0 0,1 120,30 Z" fill="${GREEN}"/>` +
      text(75, 22, '4 cm', 'middle', '#0369a1'),
  ),
  'v6-thang-cheo': (() => {
    const A: P = [75, 25];
    const B: P = [185, 25];
    const C: P = [235, 135];
    const D: P = [25, 135];
    // Giao điểm O của AC (75,25)->(235,135) và BD (185,25)->(25,135): y = 25 + 110*(110/(110+210)) = 62.8, x = 130
    const O: P = [130, 63];
    return svg(
      260,
      160,
      poly([A, B, O], LIGHT) +
        poly([O, C, D], SHADE) +
        poly([A, B, C, D], 'none') +
        line(A, C) +
        line(B, D) +
        text(A[0] - 6, A[1] - 6, 'A', 'end') +
        text(B[0] + 6, B[1] - 6, 'B', 'start') +
        text(C[0] + 6, C[1] + 6, 'C', 'start') +
        text(D[0] - 6, D[1] + 6, 'D', 'end') +
        text(O[0], O[1] + 20, 'O') +
        text(130, 48, '25', 'middle', '#0369a1') +
        text(130, 114, '64', 'middle', '#c2410c'),
    );
  })(),
  'gk2-d1-c2': svg(
    360,
    240,
    // 4 hình khai triển hình hộp chữ nhật (A, B, C hợp lệ; D hai đáy cùng phía)
    text(18, 28, 'A.', 'start') +
      cells(38, 18, 22, [
        [1, 0], [1, 1], [1, 2], [1, 3],
        [0, 2], [2, 2],
      ]) +
      text(192, 28, 'B.', 'start') +
      cells(212, 18, 22, [
        [1, 0], [1, 1], [1, 2], [1, 3],
        [2, 0], [0, 2],
      ]) +
      text(18, 142, 'C.', 'start') +
      cells(38, 132, 22, [
        [1, 0], [1, 1], [1, 2], [1, 3],
        [0, 0], [2, 2],
      ]) +
      text(192, 142, 'D.', 'start') +
      cells(212, 132, 22, [
        [1, 0], [1, 1], [1, 2], [1, 3],
        [2, 0], [2, 2],
      ]),
  ),
  'gk2-d1-b2': svg(
    240,
    190,
    // Khối gỗ ghép: đế xanh 5×3×2, khối vàng 2×2×5, khối đỏ 1×2×3
    // Vẽ giản lược mặt chiếu phối cảnh rõ kích thước
    `<rect x="45" y="110" width="130" height="50" fill="#86efac"/>` +
      `<rect x="45" y="30" width="52" height="80" fill="#fde047"/>` +
      `<rect x="97" y="62" width="26" height="48" fill="#fca5a5"/>` +
      line([35, 30], [35, 160]) +
      text(29, 98, '8 cm', 'end', '#c2410c') +
      text(71, 22, '2 cm', 'middle', '#0369a1') +
      text(132, 92, '3 cm', 'start', '#c2410c') +
      text(110, 178, '5 cm (sâu 2 cm · cao đế 3 cm)', 'middle', '#0369a1'),
  ),
  'gk2-d2-c1': svg(
    360,
    220,
    // Hình lập phương mẫu (mặt trước có chấm tròn, mặt trên xám) + 4 mảnh bìa A, B, C, D
    `<rect x="18" y="25" width="32" height="32" fill="#fff"/>` +
      `<polygon points="18,25 30,13 62,13 50,25" fill="#94a3b8"/>` +
      `<polygon points="50,25 62,13 62,45 50,57" fill="#fff"/>` +
      `<circle cx="34" cy="41" r="4" fill="#64748b" stroke="none"/>` +
      // A
      cells(86, 20, 16, [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]]) +
      `<circle cx="110" cy="44" r="3" fill="#64748b" stroke="none"/>` +
      `<rect x="102" y="68" width="16" height="16" fill="#94a3b8"/>` +
      text(110, 102, 'A') +
      // B
      cells(154, 20, 16, [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]]) +
      `<rect x="154" y="36" width="16" height="16" fill="#94a3b8"/>` +
      `<circle cx="194" cy="44" r="3" fill="#64748b" stroke="none"/>` +
      text(178, 102, 'B') +
      // C (đúng: chấm và xám kề nhau)
      cells(222, 20, 16, [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]]) +
      `<circle cx="246" cy="60" r="3" fill="#64748b" stroke="none"/>` +
      `<rect x="238" y="68" width="16" height="16" fill="#94a3b8"/>` +
      text(246, 102, 'C') +
      // D
      cells(290, 20, 16, [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]]) +
      `<rect x="306" y="20" width="16" height="16" fill="#94a3b8"/>` +
      `<rect x="290" y="36" width="16" height="16" fill="#94a3b8"/>` +
      `<rect x="322" y="36" width="16" height="16" fill="#94a3b8"/>` +
      `<rect x="306" y="52" width="16" height="16" fill="#94a3b8"/>` +
      `<circle cx="314" cy="44" r="3" fill="#64748b" stroke="none"/>` +
      text(314, 102, 'D'),
  ),
  'gk2-d3-c6': svg(
    360,
    180,
    // Hình khai triển dấu + - × ÷ và 4 hình lập phương A, B, C, D
    cells(235, 22, 26, [[0, 2, '×'], [1, 0], [1, 1, '+'], [1, 2, '−'], [1, 3, '÷'], [2, 1]]) +
      // A, B, C, D bên trái
      `<rect x="18" y="34" width="32" height="32" fill="#fff"/>` +
      `<polygon points="18,34 30,22 62,22 50,34" fill="#fff"/>` +
      `<polygon points="50,34 62,22 62,54 50,66" fill="#fff"/>` +
      text(34, 55, '−') + text(40, 31, '×') + text(56, 49, '+') + text(36, 86, 'A') +
      `<rect x="74" y="34" width="32" height="32" fill="#fff"/>` +
      `<polygon points="74,34 86,22 118,22 106,34" fill="#fff"/>` +
      `<polygon points="106,34 118,22 118,54 106,66" fill="#fff"/>` +
      text(90, 55, '÷') + text(96, 31, '+') + text(112, 49, '×') + text(92, 86, 'B') +
      `<rect x="130" y="34" width="32" height="32" fill="#fff"/>` +
      `<polygon points="130,34 142,22 174,22 162,34" fill="#fff"/>` +
      `<polygon points="162,34 174,22 174,54 162,66" fill="#fff"/>` +
      text(146, 55, '−') + text(152, 31, '+') + text(168, 49, '÷') + text(148, 86, 'C') +
      `<rect x="186" y="34" width="32" height="32" fill="#fff"/>` +
      `<polygon points="186,34 198,22 230,22 218,34" fill="#fff"/>` +
      `<polygon points="218,34 230,22 230,54 218,66" fill="#fff"/>` +
      text(202, 55, '−') + text(208, 31, '×') + text(224, 49, '÷') + text(204, 86, 'D'),
  ),
  'ck2-d3-c7': (() => {
    const M: P = [85, 25];
    const N: P = [155, 25];
    const E: P = [155, 95];
    const F: P = [85, 95];
    const Q: P = [40, 95];
    const P1: P = [200, 95];
    return svg(
      240,
      125,
      poly([M, N, P1, Q], LIGHT) +
        line(M, F) +
        line(N, E) +
        right(F, [1, 0], [0, -1], 7) +
        text(M[0], M[1] - 6, 'M') +
        text(N[0], N[1] - 6, 'N') +
        text(Q[0] - 6, Q[1] + 16, 'Q', 'end') +
        text(F[0], F[1] + 16, 'F') +
        text(E[0], E[1] + 16, 'E') +
        text(P1[0] + 6, P1[1] + 16, 'P', 'start'),
    );
  })(),
  'ck2-d3-b3': svg(
    200,
    200,
    // 4 nửa hình tròn đường kính 70 quanh hình vuông (65,65)-(135,135)
    `<path d="M65,65 A35,35 0 0,1 135,65 A35,35 0 0,1 135,135 A35,35 0 0,1 65,135 A35,35 0 0,1 65,65 Z" fill="#fef3c7"/>` +
      `<rect x="65" y="65" width="70" height="70" fill="none" stroke-dasharray="5 4"/>` +
      text(100, 128, '3 cm', 'middle', '#0369a1'),
  ),
  'ck2-d4-c7': svg(
    250,
    210,
    // Hươu Vàng 25% (0..90°), Gấu Đen 12.5% (90..135°), Thỏ Trắng 15% (135..189°), Sóc Nâu 47.5% (189..360°)
    `<path d="M125,105 L125,25 A80,80 0 0,1 205,105 Z" fill="#fde047"/>` +
      `<path d="M125,105 L205,105 A80,80 0 0,1 182,162 Z" fill="#86efac"/>` +
      `<path d="M125,105 L182,162 A80,80 0 0,1 112,184 Z" fill="#7dd3fc"/>` +
      `<path d="M125,105 L112,184 A80,80 0 0,1 125,25 Z" fill="#fb923c"/>` +
      `<circle cx="125" cy="105" r="80" fill="none"/>` +
      text(158, 72, 'Hươu 25%', 'middle', '#854d0e') +
      text(165, 134, 'Gấu 12,5%', 'middle', '#14532d') +
      text(142, 168, 'Thỏ 15%', 'middle', '#0c4a6e') +
      text(82, 108, 'Sóc Nâu 47,5%', 'middle', '#7c2d12'),
  ),
  'ck2-d5-c3': svg(
    250,
    210,
    // Bơi 18.75% (67.5°), Cờ vua 12.5% (45°), Nhảy dây 37.5% (135°), Cầu lông 31.25% (112.5°)
    `<path d="M125,105 L125,25 A80,80 0 0,1 199,74 Z" fill="#7dd3fc"/>` +
      `<path d="M125,105 L199,74 A80,80 0 0,1 199,136 Z" fill="#fdba74"/>` +
      `<path d="M125,105 L199,136 A80,80 0 0,1 51,136 Z" fill="#fde047"/>` +
      `<path d="M125,105 L51,136 A80,80 0 0,1 125,25 Z" fill="#86efac"/>` +
      `<circle cx="125" cy="105" r="80" fill="none"/>` +
      text(156, 62, 'Bơi 18,75%') +
      text(172, 112, 'Cờ vua 12,5%') +
      text(125, 162, 'Nhảy dây 37,5%') +
      text(76, 86, 'Cầu lông 31,25%'),
  ),
  'v6-nksp-b4': svg(
    220,
    205,
    // 3 hình tròn tâm A(110,75), B(85,118), C(135,118), r=50
    `<circle cx="110" cy="75" r="50" fill="none"/>` +
      `<circle cx="85" cy="118" r="50" fill="none"/>` +
      `<circle cx="135" cy="118" r="50" fill="none"/>` +
      `<circle cx="110" cy="75" r="3" fill="${INK}"/>` +
      `<circle cx="85" cy="118" r="3" fill="${INK}"/>` +
      `<circle cx="135" cy="118" r="3" fill="${INK}"/>` +
      // Tô đậm gần đúng 3 phần cánh giao đôi
      `<path d="M85,118 A50,50 0 0,1 110,75 A50,50 0 0,1 60,75 A50,50 0 0,0 85,118 Z" fill="#94a3b8" fill-opacity="0.5"/>` +
      `<path d="M110,75 A50,50 0 0,1 135,118 A50,50 0 0,0 160,75 A50,50 0 0,1 110,75 Z" fill="#94a3b8" fill-opacity="0.5"/>` +
      `<path d="M85,118 A50,50 0 0,0 135,118 A50,50 0 0,1 110,161 A50,50 0 0,1 85,118 Z" fill="#94a3b8" fill-opacity="0.5"/>` +
      text(110, 66, 'A') + text(74, 124, 'B', 'end') + text(146, 124, 'C', 'start'),
  ),
  'v6-hm-c1': svg(
    200,
    200,
    `<rect x="35" y="35" width="130" height="130" fill="#94a3b8" fill-opacity="0.45"/>` +
      `<circle cx="100" cy="100" r="65" fill="#fff"/>` +
      line([35, 100], [165, 100]) +
      dot([100, 100]) +
      text(100, 25, '20 cm', 'middle', '#0369a1'),
  ),
  'v6-hm-c5': svg(
    230,
    190,
    // Căn phòng chữ L: (50,25) -> (120,25) -> (120,75) -> (170,75) -> (170,155) -> (50,155)
    poly([[50, 25], [120, 25], [120, 75], [170, 75], [170, 155], [50, 155]], '#f8fafc') +
      text(85, 18, '3 m', 'middle', '#0369a1') +
      text(42, 95, '4,5 m', 'end', '#0369a1') +
      text(110, 174, '4,5 m', 'middle', '#0369a1') +
      text(178, 120, '3 m', 'start', '#0369a1') +
      dot([55, 150]) +
      dot([165, 80]),
  ),
  'v6-hm-c8': svg(
    330,
    80,
    // 1 tam giác, 2 tam giác, 3 tam giác
    poly([[20, 60], [40, 25], [60, 60]], 'none') +
      poly([[85, 60], [105, 25], [125, 60]], 'none') +
      poly([[105, 25], [125, 60], [145, 25]], 'none') +
      poly([[125, 60], [145, 25], [165, 60]], 'none') +
      poly([[195, 60], [215, 25], [235, 60]], 'none') +
      poly([[215, 25], [235, 60], [255, 25]], 'none') +
      poly([[235, 60], [255, 25], [275, 60]], 'none') +
      poly([[255, 25], [275, 60], [295, 25]], 'none') +
      poly([[275, 60], [295, 25], [315, 60]], 'none'),
  ),
  'v6-hm-c9': svg(
    240,
    140,
    `<rect x="25" y="25" width="170" height="90" fill="#64748b" fill-opacity="0.4"/>` +
      poly([[25, 115], [55, 25], [95, 115]], '#fff') +
      poly([[95, 115], [145, 25], [195, 115]], '#fff') +
      text(110, 18, '18 m', 'middle', '#0369a1') +
      text(203, 75, '8 m', 'start', '#0369a1'),
  ),

  // ===== Biểu đồ hình quạt tròn – VBT Toán 5 Tập 2 (Chủ đề 11 & Đề cuối năm) =====
  'vbt-pie-clb': pieSvg('Tỉ lệ thành viên các CLB', [
    { label: 'Bóng đá', pct: 50, fill: '#38bdf8' },
    { label: 'Cờ vua', pct: 35, fill: '#fbbf24' },
    { label: 'Bóng rổ', pct: 10, fill: '#fb7185' },
    { label: 'Nhạc', pct: 5, fill: '#a78bfa' },
  ]),
  'vbt-pie-5b': pieSvg('Cách đi đến trường lớp 5B', [
    { label: 'Xe đạp', pct: 55, fill: '#38bdf8' },
    { label: 'Đi bộ', pct: 25, fill: '#34d399' },
    { label: 'Bố mẹ đèo', pct: 15, fill: '#fbbf24' },
    { label: 'Khác', pct: 5, fill: '#cbd5e1' },
  ]),
  'vbt-pie-5c': pieSvg('Học sinh lớp 5C đạt giải Toán', [
    { label: 'Giải Ba', pct: 45, fill: '#38bdf8' },
    { label: 'Khuyến khích', pct: 25, fill: '#34d399' },
    { label: 'Giải Nhì', pct: 20, fill: '#fbbf24' },
    { label: 'Giải Nhất', pct: 10, fill: '#fb7185' },
  ]),
  'vbt-pie-pizza': pieSvg('Bánh pi-da bán ra trong tuần', [
    { label: 'Cỡ vừa', pct: 60, fill: '#fb923c' },
    { label: 'Cỡ nhỏ', pct: 30, fill: '#fde047' },
    { label: 'Cỡ lớn', pct: 10, fill: '#f87171' },
  ]),
  'vbt-pie-ck2': pieSvg('CLB thể thao trường tiểu học', [
    { label: 'Bóng rổ', pct: 42, fill: '#fb923c' },
    { label: 'Bóng chuyền', pct: 25, fill: '#38bdf8' },
    { label: 'Cầu lông', pct: 18, fill: '#34d399' },
    { label: 'Bóng đá', pct: 15, fill: '#f472b6' },
  ]),
};

/** Vẽ biểu đồ hình quạt tròn kèm chú thích màu rõ ràng, không đè chữ */
function pieSvg(title: string, slices: { label: string; pct: number; fill: string }[]) {
  const cx = 88;
  const cy = 104;
  const r = 68;
  let angle = -Math.PI / 2;
  let paths = '';
  let legend = '';
  slices.forEach((s, i) => {
    const sweep = (s.pct / 100) * Math.PI * 2;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(angle + sweep);
    const y2 = cy + r * Math.sin(angle + sweep);
    const large = sweep > Math.PI ? 1 : 0;
    paths += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${s.fill}" stroke="#fff" stroke-width="1.8"/>`;
    if (s.pct >= 12) {
      const mid = angle + sweep / 2;
      const tx = cx + r * 0.62 * Math.cos(mid);
      const ty = cy + r * 0.62 * Math.sin(mid) + 4;
      paths += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a" stroke="none">${s.pct}%</text>`;
    }
    const ly = 56 + i * 28;
    legend += `<rect x="174" y="${ly - 11}" width="13" height="13" rx="3" fill="${s.fill}" stroke="#475569" stroke-width="0.8"/>`;
    legend += `<text x="193" y="${ly}" text-anchor="start" font-size="12" font-weight="600" fill="#1e293b" stroke="none">${s.label}: ${s.pct}%</text>`;
    angle += sweep;
  });
  return svg(
    330,
    185,
    `<text x="165" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a" stroke="none">${title}</text>` +
      paths +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#334155" stroke-width="1.5"/>` +
      legend,
  );
}
