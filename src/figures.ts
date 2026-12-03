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

  // ===== Hình chung cho câu luyện thêm =====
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
};
