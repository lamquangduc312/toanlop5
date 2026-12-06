/**
 * Ngân hàng câu SINH TỰ ĐỘNG cho Đề mô phỏng cuối kì I – Toán: đúng các dạng của 10 đề luyện CK1 Đại Kim
 * nhưng số liệu MỚI (validateData chặn câu chung ≥ 2 số đặc trưng với câu Đại Kim).
 *
 * Mỗi câu có mã cố định `mp-<dạng>-<n>`; số liệu sinh từ chính mã câu (seed) → tải lại web vẫn y nguyên,
 * thống kê trên Firestore gắn đúng câu. KHÔNG sửa cách sinh của dạng đã có (mã cũ sẽ đổi nội dung):
 * muốn đổi thì thêm dạng mới với tên mới.
 */
import type { MCQuestion, InputQuestion, Question, TopicId } from './types';

export const POOL_PREFIX = 'mp-';
export const isPoolQuestion = (id: string) => id.startsWith(POOL_PREFIX);
const VARIANTS = 12;
const SRC = 'Đề mô phỏng CK1 – dạng đề Đại Kim, số liệu mới';

// ---------- Số ngẫu nhiên cố định theo mã câu ----------
interface Rand {
  int(a: number, b: number): number;
  pick<T>(list: readonly T[]): T;
  shuffle<T>(list: T[]): T[];
}

function rand(seed: string): Rand {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let s = h >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (a: number, b: number) => a + Math.floor(next() * (b - a + 1));
  return {
    int,
    pick: (list) => list[int(0, list.length - 1)],
    shuffle: (list) => {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) {
        const j = int(0, i);
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
  };
}

// ---------- Viết số kiểu Việt Nam ----------
const fix = (x: number) => Math.round(x * 1e6) / 1e6;

/** 1234,5 → "1234,5"; 11095 → "11 095" (từ 5 chữ số phần nguyên mới cách nhóm) */
export function vn(x: number): string {
  const [i, f] = String(fix(x)).split('.');
  const int = i.length >= 5 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : i;
  return f ? `${int},${f}` : int;
}
/** Đáp án để chấm (không cách nhóm) */
const ans = (x: number) => vn(x).replace(/ /g, '');

/** Số thập phân có đúng `dp` chữ số phần thập phân (chữ số cuối khác 0) */
function dec(r: Rand, min: number, max: number, dp: number): number {
  const p = 10 ** dp;
  let f = r.int(1, p - 1);
  if (f % 10 === 0) f += r.int(1, 9);
  return fix(r.int(min, max) + Math.min(f, p - 1) / p);
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

// ---------- Dựng câu ----------
function mc(id: string, topicId: TopicId, prompt: string, correct: string, wrong: string[], explanation: string, points: number, r: Rand | null): MCQuestion {
  const others = [...new Set(wrong.filter((w) => w !== correct))].slice(0, 3);
  const options = r ? r.shuffle([correct, ...others]) : [correct, ...others];
  return { id, topicId, type: 'mc', prompt, options, answer: options.indexOf(correct), explanation, source: SRC, points };
}

function fixedMc(id: string, topicId: TopicId, prompt: string, options: string[], answer: number, explanation: string, points: number): MCQuestion {
  return { id, topicId, type: 'mc', prompt, options, answer, explanation, source: SRC, points };
}

function input(id: string, topicId: TopicId, prompt: string, answer: number, explanation: string, points: number, unit?: string): InputQuestion {
  return { id, topicId, type: 'input', prompt, answers: [ans(answer)], explanation, source: SRC, points, unit };
}

const CMP = ['>', '<', '='];
const cmpIndex = (a: number, b: number) => (fix(a) > fix(b) ? 0 : fix(a) < fix(b) ? 1 : 2);
const PLACE = ['phần mười', 'phần trăm', 'phần nghìn'];

interface Form {
  topicId: TopicId;
  points: number;
  /** Một câu, hoặc nhiều câu đi liền nhau (vd diện tích thửa ruộng → sản lượng) */
  make: (id: string, r: Rand) => Question | Question[];
}

// ======================= PHẦN I – TRẮC NGHIỆM (0,5 điểm) =======================
const FORMS: Record<string, Form> = {
  // --- Cấu tạo số thập phân ---
  dvgt: {
    topicId: 'doc-viet-stp',
    points: 0.5,
    make: (id, r) => {
      const digits = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      const decs = digits.slice(0, 3);
      const pos = r.int(1, 3);
      const t = decs[pos - 1];
      const intDigits = r.shuffle(digits.slice(3).concat([0])).slice(0, r.int(2, 3));
      if (intDigits[0] === 0) intDigits.reverse();
      const x = `${intDigits.join('')},${decs.join('')}`;
      const vals = [t / 10, t / 100, t / 1000, t].map(vn);
      return mc(id, 'doc-viet-stp', `Giá trị của chữ số ${t} trong số ${x} là:`, vals[pos - 1], vals,
        `Chữ số ${t} đứng ở hàng ${PLACE[pos - 1]} → giá trị là ${t}/${10 ** pos} = ${vals[pos - 1]}.`, 0.5, r);
    },
  },
  dvct: {
    topicId: 'doc-viet-stp',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(2, 99);
      const m = r.int(1, 9);
      const k = r.int(1, 9);
      const kind = r.int(0, 2);
      const [parts, correct, wrong] =
        kind === 0
          ? [`${m} phần mười, ${k} phần nghìn`, `${a},${m}0${k}`, [`${a},${m}${k}`, `${a},${m}00${k}`, `${a},0${m}${k}`]]
          : kind === 1
            ? [`${k} phần trăm`, `${a},0${k}`, [`${a},${k}`, `${a},00${k}`, `${a},000${k}`]]
            : [`${k} phần nghìn`, `${a},00${k}`, [`${a},${k}`, `${a},0${k}`, `${a},000${k}`]];
      return mc(id, 'doc-viet-stp', `Số thập phân gồm ${a} đơn vị, ${parts} viết là:`, correct, wrong,
        `Phần nguyên ${a}; phần thập phân viết lần lượt hàng phần mười, phần trăm, phần nghìn – hàng nào không có thì viết 0.\nVậy số đó là ${correct}.`, 0.5, r);
    },
  },
  dvh: {
    topicId: 'doc-viet-stp',
    points: 0.5,
    make: (id, r) => {
      const d = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5);
      const x = `${d[0]}${d[1]},${d[2]}${d[3]}${d[4]}`;
      const pos = r.int(0, 2);
      const correct = String(d[2 + pos]);
      return mc(id, 'doc-viet-stp', `Trong số thập phân ${x}, chữ số hàng ${PLACE[pos]} là:`, correct, d.filter((v) => String(v) !== correct).map(String),
        `Sau dấu phẩy lần lượt là hàng phần mười (${d[2]}), phần trăm (${d[3]}), phần nghìn (${d[4]}).\nChữ số hàng ${PLACE[pos]} là ${correct}.`, 0.5, r);
    },
  },
  // --- Phân số thập phân, hỗn số ---
  psh: {
    topicId: 'phan-so-tp',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(1, 15);
      const c = r.pick([10, 100, 1000, 20, 25, 50, 200, 250, 500, 300]);
      let b = c === 300 ? 3 * r.int(1, 99) : r.int(1, c - 1);
      if (c >= 100 && c !== 300 && b % 10 === 0) b += 1;
      const v = b / c;
      const g = gcd(b, c);
      const cc = c / g;
      const den = [10, 100, 1000].find((p) => p % cc === 0)!;
      const num = (b / g) * (den / cc);
      const step = [10, 100, 1000].includes(c) ? `${b}/${c} = ${vn(v)}` : `${b}/${c} = ${num}/${den} = ${vn(v)}`;
      return mc(id, 'phan-so-tp', `Hỗn số ${a} ${b}/${c} viết dưới dạng số thập phân là:`, vn(a + v),
        [`${a},${b}`, vn(a + v / 10), vn(a + (v * 10 < 1 ? v * 10 : v / 100)), vn(a + 1 + v)],
        `${step} → ${a} ${b}/${c} = ${a} + ${vn(v)} = ${vn(a + v)}.`, 0.5, r);
    },
  },
  psp: {
    topicId: 'phan-so-tp',
    points: 0.5,
    make: (id, r) => {
      const q = r.pick([2, 4, 5, 8, 20, 25, 50]);
      let p = r.int(1, q - 1);
      while (gcd(p, q) !== 1) p = (p % (q - 1)) + 1;
      const den = [10, 100, 1000].find((d) => d % q === 0)!;
      return mc(id, 'phan-so-tp', `Phân số ${p}/${q} viết dưới dạng số thập phân là:`, vn(p / q),
        [`${p},${q}`, vn(p / q / 10), vn(p / q * 10), `0,${p}`],
        `${p}/${q} = ${(p * den) / q}/${den} = ${vn(p / q)} (hoặc lấy ${p} : ${q}).`, 0.5, r);
    },
  },
  // --- Làm tròn ---
  ltr: {
    topicId: 'lam-tron',
    points: 0.5,
    make: (id, r) => {
      const n = r.int(1, 99) * 1000 + r.int(101, 999);
      const x = n / 1000;
      const k = r.int(0, 2); // 0: đơn vị, 1: phần mười, 2: phần trăm
      const p = 10 ** (3 - k);
      const round = (Math.round(n / p) * p) / 1000;
      const down = (Math.floor(n / p) * p) / 1000;
      const up = (Math.ceil(n / p) * p) / 1000;
      const other = k === 2 ? (Math.round(n / 100) * 100) / 1000 : (Math.round(n / 10) * 10) / 1000;
      const ctx = r.pick([
        ['', ''],
        ['Cân nặng của một quả bưởi là ', ' kg'],
        ['Thời gian chạy 60 m của bạn Hà là ', ' giây'],
        ['Chiều cao của cây cau là ', ' m'],
      ] as const);
      const place = ['số tự nhiên gần nhất', 'hàng phần mười', 'hàng phần trăm'][k];
      const prompt = ctx[0]
        ? `${ctx[0]}${vn(x)}${ctx[1]}. Làm tròn số đo đó đến ${place} ta được:`
        : `Làm tròn số thập phân ${vn(x)} đến ${place} được số:`;
      const u = ctx[1];
      const next = n % p >= p / 2 ? 'lớn hơn hoặc bằng 5 → cộng thêm 1 vào' : 'bé hơn 5 → giữ nguyên';
      return mc(id, 'lam-tron', prompt, vn(round) + u, [vn(down) + u, vn(up) + u, vn(other) + u, vn(x) + u],
        `Xét chữ số ngay sau ${k === 0 ? 'hàng đơn vị' : place}: ${next} chữ số hàng làm tròn, bỏ các chữ số phía sau.\n${vn(x)} ≈ ${vn(round)}.`, 0.5, r);
    },
  },
  ltc: {
    topicId: 'lam-tron',
    points: 0.5,
    make: (id, r) => {
      const t = r.int(11, 99) / 10;
      const opts = [t - 0.05, t - 0.06, t + 0.04, t + 0.05].map(vn);
      return mc(id, 'lam-tron', `Trong các số dưới đây, số thập phân BÉ NHẤT khi làm tròn đến hàng phần mười được số ${vn(t)} là:`, opts[0], opts,
        `Làm tròn đến hàng phần mười được ${vn(t)}: các số từ ${opts[0]} đến dưới ${opts[3]}.\n${opts[1]} → ${vn(t - 0.1)}; ${opts[3]} → ${vn(t + 0.1)}.\nSố bé nhất là ${opts[0]}.`, 0.5, r);
    },
  },
  // --- Diện tích, đơn vị đo diện tích ---
  dtkm: {
    topicId: 'dien-tich',
    points: 0.5,
    make: (id, r) => {
      const a = r.pick([dec(r, 1, 19, 3), dec(r, 0, 0, 3), dec(r, 1, 9, 2)]);
      return mc(id, 'dien-tich', `${vn(a)} km² = … ha. Số thích hợp điền vào chỗ chấm là:`, vn(a * 100), [vn(a * 10), vn(a * 1000), vn(a * 10000)],
        `1 km² = 100 ha → ${vn(a)} km² = ${vn(a)} × 100 = ${vn(a * 100)} ha.`, 0.5, r);
    },
  },
  dtha: {
    topicId: 'dien-tich',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(1, 9);
      const b = r.pick([r.int(11, 99), r.int(101, 999), r.int(1001, 9999)]);
      return mc(id, 'dien-tich', `Số thích hợp điền vào chỗ chấm: ${a} ha ${b} m² = … ha là:`, vn(a + b / 10000),
        [vn(a + b / 1000), `${a},${b}`, vn(a + b / 100000), vn(a + b / 100)],
        `1 ha = 10 000 m² → ${b} m² = ${b}/10 000 ha = ${vn(b / 10000)} ha.\n${a} ha ${b} m² = ${vn(a + b / 10000)} ha.`, 0.5, r);
    },
  },
  dtvu: {
    topicId: 'dien-tich',
    points: 0.5,
    make: (id, r) => {
      const s = r.pick([r.int(3, 15), r.int(3, 9) + 0.5]);
      const P = s * 4;
      if (r.int(0, 1) === 0)
        return mc(id, 'dien-tich', `Một hình vuông có chu vi là ${vn(P)} cm thì diện tích hình vuông đó là:`, `${vn(s * s)} cm²`,
          [`${vn(P * P)} cm²`, `${vn((P / 2) * (P / 2))} cm²`, `${vn(P)} cm²`],
          `Cạnh hình vuông: ${vn(P)} : 4 = ${vn(s)} (cm)\nDiện tích: ${vn(s)} × ${vn(s)} = ${vn(s * s)} (cm²).`, 0.5, r);
      const side = Math.round(s);
      return mc(id, 'dien-tich', `Một hình vuông có diện tích là ${side * side} cm² thì chu vi hình vuông đó là:`, `${side * 4} cm`,
        [`${side} cm`, `${vn((side * side) / 4)} cm`, `${side * side * 4} cm`, `${side * 2} cm`],
        `${side} × ${side} = ${side * side} → cạnh hình vuông là ${side} cm.\nChu vi: ${side} × 4 = ${side * 4} (cm).`, 0.5, r);
    },
  },
  // --- Hình tam giác ---
  tgs: {
    topicId: 'tam-giac',
    points: 0.5,
    make: (id, r) => {
      const u = r.pick(['cm', 'dm', 'm']);
      const [p, q] = r.pick([[1, 2], [3, 4], [2, 3], [3, 5]] as const);
      const b = q * r.int(2, 8);
      const useFrac = r.int(0, 1) === 0;
      const h = useFrac ? (b * p) / q : r.int(3, 20);
      const S = (b * h) / 2;
      const prompt = useFrac
        ? `Một hình tam giác có độ dài đáy ${b} ${u}, chiều cao bằng ${p}/${q} độ dài đáy. Diện tích của hình tam giác đó là:`
        : `Diện tích hình tam giác có độ dài đáy ${b} ${u} và chiều cao ${h} ${u} là:`;
      return mc(id, 'tam-giac', prompt, `${vn(S)} ${u}²`, [`${vn(b * h)} ${u}²`, `${vn(b + h)} ${u}²`, `${vn(S / 2)} ${u}²`, `${vn(b * h * 2)} ${u}²`],
        `${useFrac ? `Chiều cao: ${b} × ${p} : ${q} = ${vn(h)} (${u})\n` : ''}Diện tích = Đáy × Chiều cao : 2 = ${b} × ${vn(h)} : 2 = ${vn(S)} (${u}²).`, 0.5, r);
    },
  },
  tgd: {
    topicId: 'tam-giac',
    points: 0.5,
    make: (id, r) => {
      const B = r.int(6, 60);
      const h = r.int(4, 50);
      const S = (B * h) / 2;
      return mc(id, 'tam-giac', `Một hình tam giác có diện tích ${vn(S)} dm², chiều cao ${h} dm. Độ dài đáy tương ứng của tam giác đó là:`, `${B} dm`,
        [`${vn(B / 2)} dm`, `${B * 2} dm`, `${B + h} dm`, `${B * h} dm`],
        `Đáy = Diện tích × 2 : Chiều cao = ${vn(S)} × 2 : ${h} = ${B} (dm).`, 0.5, r);
    },
  },
  tgv: {
    topicId: 'tam-giac',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(2, 9) / 10;
      const b = r.int(2, 9) / 10;
      return mc(id, 'tam-giac', `Một tấm thảm dạng hình tam giác vuông có hai cạnh góc vuông là ${vn(a)} m và ${vn(b)} m. Diện tích tấm thảm là:`, `${vn((a * b) / 2)} m²`,
        [`${vn(a * b)} m²`, `${vn((a + b) * 2)} m²`, `${vn((a * b) / 4)} m²`],
        `Tam giác vuông: hai cạnh góc vuông là đáy và chiều cao.\nDiện tích: ${vn(a)} × ${vn(b)} : 2 = ${vn((a * b) / 2)} (m²).`, 0.5, r);
    },
  },
  // --- Hình tròn ---
  trbx: {
    topicId: 'hinh-tron',
    points: 0.5,
    make: (id, r) => {
      const [rr, u] = r.pick([[r.int(25, 40) + 0.5, 'cm'], [r.int(3, 6) / 10, 'm'], [r.int(5, 15), 'm']] as const);
      const n = r.pick([1, 10, 20, 50]);
      const C = 2 * rr * 3.14;
      const what = u === 'm' && rr >= 5 ? 'Bán kính của một chiếc đu quay' : 'Một bánh xe hình tròn có bán kính';
      const prompt =
        n === 1
          ? `${what} là ${vn(rr)} ${u}. Quay (lăn) đúng 1 vòng thì đi được quãng đường dài:`
          : `${what} là ${vn(rr)} ${u}. Quay (lăn) ${n} vòng thì đi được quãng đường dài:`;
      return mc(id, 'hinh-tron', prompt, `${vn(C * n)} ${u}`,
        [`${vn(rr * 3.14 * n)} ${u}`, `${vn(rr * rr * 3.14 * n)} ${u}`, `${vn(n === 1 ? C * 2 : C)} ${u}`],
        `1 vòng = chu vi = ${vn(rr)} × 2 × 3,14 = ${vn(C)} (${u}).${n > 1 ? `\n${n} vòng: ${vn(C)} × ${n} = ${vn(C * n)} (${u}).` : ''}`, 0.5, r);
    },
  },
  trbk: {
    topicId: 'hinh-tron',
    points: 0.5,
    make: (id, r) => {
      const d = r.pick([r.int(51, 79) / 100, r.int(12, 40)]);
      const u = d < 1 ? 'm' : 'cm';
      const C = d * 3.14;
      return mc(id, 'hinh-tron', `Một hình tròn có chu vi là ${vn(C)} ${u}. Bán kính của hình tròn đó là:`, `${vn(d / 2)} ${u}`,
        [`${vn(d)} ${u}`, `${vn(C / 2)} ${u}`, `${vn(d * 2)} ${u}`],
        `Đường kính = Chu vi : 3,14 = ${vn(C)} : 3,14 = ${vn(d)} (${u})\nBán kính = ${vn(d)} : 2 = ${vn(d / 2)} (${u}).`, 0.5, r);
    },
  },
  trgl: {
    topicId: 'hinh-tron',
    points: 0.5,
    make: (id, r) => {
      const k = r.int(2, 6);
      if (r.int(0, 1) === 0)
        return mc(id, 'hinh-tron', `Bán kính của hình tròn gấp lên ${k} lần thì diện tích hình tròn đó sẽ gấp lên:`, `${k * k} lần`,
          [`${k} lần`, `${k * 2} lần`, `${k * k * k} lần`, `${k * k * 2} lần`],
          `Diện tích = r × r × 3,14. Bán kính gấp ${k} lần → diện tích gấp ${k} × ${k} = ${k * k} lần.`, 0.5, r);
      return mc(id, 'hinh-tron', `Đường kính của hình tròn gấp lên ${k} lần thì chu vi hình tròn đó sẽ gấp lên:`, `${k} lần`,
        [`${k * k} lần`, `${k * 2} lần`, `${k + 1} lần`, `${k * 3} lần`],
        `Chu vi = d × 3,14. Đường kính gấp ${k} lần → chu vi cũng gấp ${k} lần.`, 0.5, r);
    },
  },
  // --- Hình thang ---
  hts: {
    topicId: 'hinh-thang',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(6, 20) + r.pick([0, 0.5]);
      const b = fix(a - r.int(2, 5));
      const tbc = r.int(0, 1) === 0;
      const h = tbc ? (a + b) / 2 : r.int(3, 12);
      const S = ((a + b) * h) / 2;
      const prompt = tbc
        ? `Một hình thang có đáy lớn ${vn(a)} cm, đáy bé ${vn(b)} cm, chiều cao bằng trung bình cộng hai đáy. Diện tích hình thang là:`
        : `Diện tích hình thang có đáy lớn ${vn(a)} cm, đáy bé ${vn(b)} cm và chiều cao ${h} cm là:`;
      return mc(id, 'hinh-thang', prompt, `${vn(S)} cm²`, [`${vn((a + b) * h)} cm²`, `${vn((a * b) / 2)} cm²`, `${vn(S / 2)} cm²`],
        `${tbc ? `Chiều cao: (${vn(a)} + ${vn(b)}) : 2 = ${vn(h)} (cm)\n` : ''}Diện tích = (Đáy lớn + Đáy bé) × Chiều cao : 2 = (${vn(a)} + ${vn(b)}) × ${vn(h)} : 2 = ${vn(S)} (cm²).`, 0.5, r);
    },
  },
  htd: {
    topicId: 'hinh-thang',
    points: 0.5,
    make: (id, r) => {
      const T = r.int(8, 40);
      const h = r.int(3, 15);
      const S = (T * h) / 2;
      return mc(id, 'hinh-thang', `Một hình thang có diện tích ${vn(S)} dm² và chiều cao ${h} dm. Tổng độ dài hai đáy của hình thang là:`, `${T} dm`,
        [`${vn(T / 2)} dm`, `${T * 2} dm`, `${T + h} dm`, `${T * h} dm`],
        `Tổng hai đáy = Diện tích × 2 : Chiều cao = ${vn(S)} × 2 : ${h} = ${T} (dm).`, 0.5, r);
    },
  },
  // --- Tính toán (trắc nghiệm) ---
  ttds: {
    topicId: 'tinh-toan',
    points: 0.5,
    make: (id, r) => {
      const st = (x: number): [string, boolean, string][] => {
        const X = vn(x);
        return [
          [`${X} × 0,1 = ${X} : 10`, true, 'nhân với 0,1 chính là chia cho 10'],
          [`${X} × 0,01 = ${X} : 100`, true, 'nhân với 0,01 chính là chia cho 100'],
          [`${X} : 0,1 = ${X} × 10`, true, 'chia cho 0,1 chính là nhân với 10'],
          [`${X} × 0,1 = ${X} : 100`, false, `nhân với 0,1 là chia cho 10 (không phải 100)`],
          [`${X} : 0,01 = ${X} : 100`, false, `chia cho 0,01 là NHÂN với 100`],
          [`${X} × 10 = ${vn(x * 10)}`, true, `${X} × 10 = ${vn(x * 10)}`],
          [`${X} × 0,01 = ${vn(x * 100)}`, false, `${X} × 0,01 = ${vn(x / 100)}`],
          [`${X} : 0,1 = ${vn(x / 10)}`, false, `${X} : 0,1 = ${vn(x * 10)}`],
          [`${X} : 0,01 = ${vn(x * 100)}`, true, `${X} : 0,01 = ${X} × 100 = ${vn(x * 100)}`],
          [`${X} : 0,5 = ${X} × 2`, true, 'chia cho 0,5 chính là nhân với 2'],
          [`${X} : 0,25 = ${X} × 2`, false, 'chia cho 0,25 là nhân với 4'],
        ];
      };
      const [A, B] = r.shuffle(st(dec(r, 1, 99, 2))).slice(0, 2);
      const label = (v: boolean) => (v ? 'Đ' : 'S');
      return fixedMc(id, 'tinh-toan', `Đúng ghi Đ, sai ghi S:\nA. ${A[0]}\nB. ${B[0]}\nCách ghi đúng là:`,
        ['A – Đ, B – Đ', 'A – Đ, B – S', 'A – S, B – Đ', 'A – S, B – S'], (A[1] ? 0 : 2) + (B[1] ? 0 : 1),
        `A – ${label(A[1])}: ${A[2]}.\nB – ${label(B[1])}: ${B[2]}.`, 0.5);
    },
  },
  ttnv: {
    topicId: 'tinh-toan',
    points: 0.5,
    make: (id, r) => {
      const x = dec(r, 1, 99, 3);
      const m = r.pick([10, 100, 1000, 0.1, 0.01]);
      return mc(id, 'tinh-toan', `Số ${vn(x)} nhân với số nào để được ${vn(x * m)}?`, vn(m), [10, 100, 1000, 0.1, 0.01].map(vn),
        `${vn(x)} → ${vn(x * m)}: dấu phẩy dời sang ${m > 1 ? 'phải' : 'trái'} ${Math.abs(Math.round(Math.log10(m)))} chữ số → nhân với ${vn(m)}.`, 0.5, r);
    },
  },
  ttgb: {
    topicId: 'tinh-toan',
    points: 0.5,
    make: (id, r) => {
      const k = r.pick([2, 4, 5]);
      const x = dec(r, 5, 40, 1);
      const a = dec(r, 1, 9, 1);
      const b = fix(x * k - a);
      return mc(id, 'tinh-toan', `Một số nếu gấp lên ${k} lần rồi bớt đi ${vn(a)} thì được ${vn(b)}. Số đó là:`, vn(x),
        [vn(b + a), vn(b / k + a), vn((b - a) / k > 0 ? (b - a) / k : x + 1)],
        `Tính ngược: trước khi bớt ${vn(a)} là ${vn(b)} + ${vn(a)} = ${vn(b + a)}\nSố đó: ${vn(b + a)} : ${k} = ${vn(x)}.`, 0.5, r);
    },
  },

  // ======================= PHẦN II – TỰ LUẬN =======================
  cong: {
    topicId: 'tinh-toan',
    points: 0.25,
    make: (id, r) => {
      const a = dec(r, 10, 300, r.int(1, 2));
      const b = dec(r, 1, 99, r.int(2, 3));
      return input(id, 'tinh-toan', `Đặt tính rồi tính: ${vn(a)} + ${vn(b)}`, a + b,
        `Viết các chữ số cùng hàng thẳng cột, dấu phẩy thẳng dấu phẩy rồi cộng như số tự nhiên.\n${vn(a)} + ${vn(b)} = ${vn(a + b)}.`, 0.25);
    },
  },
  tru: {
    topicId: 'tinh-toan',
    points: 0.25,
    make: (id, r) => {
      const a = r.pick([dec(r, 60, 400, 1), r.int(100, 400)]);
      const b = dec(r, 10, 59, 2);
      return input(id, 'tinh-toan', `Đặt tính rồi tính: ${vn(a)} – ${vn(b)}`, a - b,
        `Viết thêm chữ số 0 vào phần thập phân của số bị trừ cho đủ chữ số, đặt dấu phẩy thẳng cột rồi trừ (nhớ mượn).\n${vn(a)} – ${vn(b)} = ${vn(a - b)}. Thử lại: ${vn(a - b)} + ${vn(b)} = ${vn(a)}.`, 0.25);
    },
  },
  nhan: {
    topicId: 'tinh-toan',
    points: 0.25,
    make: (id, r) => {
      const a = dec(r, 1, 60, 2);
      const b = dec(r, 1, 9, 1);
      const A = Math.round(a * 100);
      const B = Math.round(b * 10);
      return input(id, 'tinh-toan', `Đặt tính rồi tính: ${vn(a)} × ${vn(b)}`, a * b,
        `Nhân như số tự nhiên: ${A} × ${B} = ${A * B}.\nHai thừa số có tất cả 3 chữ số ở phần thập phân → tách 3 chữ số từ phải sang: ${vn(a)} × ${vn(b)} = ${vn(a * b)}.`, 0.25);
    },
  },
  chia: {
    topicId: 'tinh-toan',
    points: 0.25,
    make: (id, r) => {
      const d = dec(r, 1, 9, 1);
      const q = r.pick([dec(r, 2, 40, 1), dec(r, 1, 9, 2)]);
      const a = fix(q * d);
      return input(id, 'tinh-toan', `Đặt tính rồi tính: ${vn(a)} : ${vn(d)}`, q,
        `Số chia có 1 chữ số ở phần thập phân → dời dấu phẩy của số bị chia và số chia sang phải 1 chữ số:\n${vn(a * 10)} : ${vn(d * 10)} = ${vn(q)}. Thử lại: ${vn(q)} × ${vn(d)} = ${vn(a)}.`, 0.25);
    },
  },
  tt01: {
    topicId: 'tinh-toan',
    points: 0.25,
    make: (id, r) => {
      const x = dec(r, 1, 999, r.int(1, 2));
      const kind = r.int(0, 3);
      if (kind === 0) return input(id, 'tinh-toan', `Điền số thích hợp: ${vn(x)} : 0,01 = …`, x * 100, `Chia cho 0,01 là nhân với 100: ${vn(x)} × 100 = ${vn(x * 100)}.`, 0.25);
      if (kind === 1) return input(id, 'tinh-toan', `Điền số thích hợp: ${vn(x)} × 0,1 = …`, x / 10, `Nhân với 0,1 là chia cho 10: ${vn(x)} : 10 = ${vn(x / 10)}.`, 0.25);
      if (kind === 2) return input(id, 'tinh-toan', `Điền số thích hợp: ${vn(x)} : 0,1 = …`, x * 10, `Chia cho 0,1 là nhân với 10: ${vn(x)} × 10 = ${vn(x * 10)}.`, 0.25);
      const m = r.pick([10, 100, 0.1, 0.01]);
      return input(id, 'tinh-toan', `Điền số thích hợp: ${vn(x)} × … = ${vn(x * m)}`, m,
        `${vn(x)} → ${vn(x * m)}: dấu phẩy dời sang ${m > 1 ? 'phải' : 'trái'} ${Math.abs(Math.round(Math.log10(m)))} chữ số → số cần điền là ${vn(m)}.`, 0.25);
    },
  },
  dtdoi: {
    topicId: 'dien-tich',
    points: 0.25,
    make: (id, r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.int(1001, 99999);
        return input(id, 'dien-tich', `Điền số thích hợp: ${vn(m)} m² = … ha`, m / 10000, `1 ha = 10 000 m² → ${vn(m)} m² = ${vn(m)} : 10 000 = ${vn(m / 10000)} ha.`, 0.25);
      }
      if (kind === 1) {
        const a = r.int(2, 30);
        const b = r.int(1, 99);
        return input(id, 'dien-tich', `Viết số thập phân thích hợp: ${a} m² ${b} dm² = … m²`, a + b / 100, `1 m² = 100 dm² → ${b} dm² = ${vn(b / 100)} m².\n${a} m² ${b} dm² = ${vn(a + b / 100)} m².`, 0.25);
      }
      const k = dec(r, 1, 9, 2);
      return input(id, 'dien-tich', `Điền số thích hợp: ${vn(k)} km² = … ha`, k * 100, `1 km² = 100 ha → ${vn(k)} × 100 = ${vn(k * 100)} ha.`, 0.25);
    },
  },
  ddtan: {
    topicId: 'doi-don-vi',
    points: 0.25,
    make: (id, r) => {
      const a = r.int(1, 20);
      const kind = r.int(0, 2);
      if (kind === 0) {
        const b = r.pick([r.int(1, 9), r.int(11, 99), r.int(101, 999)]);
        return input(id, 'doi-don-vi', `Viết số thập phân thích hợp: ${a} tấn ${b} kg = … tấn`, a + b / 1000, `1 tấn = 1000 kg → ${b} kg = ${vn(b / 1000)} tấn.\n${a} tấn ${b} kg = ${vn(a + b / 1000)} tấn.`, 0.25);
      }
      if (kind === 1) {
        const y = r.int(1, 99);
        return input(id, 'doi-don-vi', `Điền số thích hợp: ${a} tấn ${y} yến = … tấn`, a + y / 100, `1 tấn = 100 yến → ${y} yến = ${vn(y / 100)} tấn.\n${a} tấn ${y} yến = ${vn(a + y / 100)} tấn.`, 0.25);
      }
      const b = r.int(1, 99);
      return input(id, 'doi-don-vi', `Viết số thập phân thích hợp: ${a} tạ ${b} kg = … tạ`, a + b / 100, `1 tạ = 100 kg → ${b} kg = ${vn(b / 100)} tạ.\n${a} tạ ${b} kg = ${vn(a + b / 100)} tạ.`, 0.25);
    },
  },
  ddkm: {
    topicId: 'doi-don-vi',
    points: 0.25,
    make: (id, r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const x = dec(r, 2, 60, r.int(2, 3));
        const i = Math.floor(x);
        return input(id, 'doi-don-vi', `Điền số thích hợp: ${vn(x)} km = ${i} km … m`, (x - i) * 1000, `${vn(x)} km = ${i} km + ${vn(x - i)} km; ${vn(x - i)} km = ${vn((x - i) * 1000)} m.`, 0.25, 'm');
      }
      if (kind === 1) {
        const a = r.int(2, 50);
        const b = r.int(1, 99);
        return input(id, 'doi-don-vi', `Viết số thập phân thích hợp: ${a} m ${b} cm = … m`, a + b / 100, `1 m = 100 cm → ${b} cm = ${vn(b / 100)} m.\n${a} m ${b} cm = ${vn(a + b / 100)} m.`, 0.25);
      }
      const m = r.int(101, 999);
      return input(id, 'doi-don-vi', `Đoạn đường từ nhà đến trường dài ${m} m. Đoạn đường đó dài … km.`, m / 1000, `1 km = 1000 m → ${m} m = ${m} : 1000 = ${vn(m / 1000)} km.`, 0.25, 'km');
    },
  },
  ssdau: {
    topicId: 'so-sanh-stp',
    points: 0.25,
    make: (id, r) => {
      const i = r.int(0, 99);
      const kind = r.int(0, 2);
      let x: number, y: number;
      if (kind === 0) {
        x = fix(i + r.int(11, 89) / 100);
        y = fix(x - r.int(1, 9) / 100 + r.int(1, 9) / 1000);
      } else if (kind === 1) {
        x = fix(i + r.int(1, 99) / 100);
        y = x;
      } else {
        x = fix(i + r.int(1, 8) / 10 + r.int(1, 9) / 100);
        y = fix(Math.floor(x * 10) / 10 + 0.1);
      }
      const sx = vn(x);
      const sy = kind === 1 ? `${vn(y)}0` : vn(y);
      const [L, R] = r.int(0, 1) === 0 ? [sx, sy] : [sy, sx];
      const lv = Number(L.replace(',', '.'));
      const rv = Number(R.replace(',', '.'));
      const ai = cmpIndex(lv, rv);
      return fixedMc(id, 'so-sanh-stp', `Điền dấu thích hợp: ${L} … ${R}`, CMP, ai,
        `So sánh phần nguyên trước, rồi lần lượt hàng phần mười, phần trăm, phần nghìn (viết thêm 0 cho đủ chữ số nếu cần).\n${L} ${CMP[ai]} ${R}.`, 0.25);
    },
  },
  dddau: {
    topicId: 'doi-don-vi',
    points: 0.25,
    make: (id, r) => {
      const a = r.int(2, 15);
      const b = r.int(1, 9);
      const val = a + b / 1000;
      const shown = r.pick([val, a + b / 100, a + b / 10]);
      const ai = cmpIndex(val, shown);
      return fixedMc(id, 'doi-don-vi', `Điền dấu thích hợp: ${a} tấn ${b} kg … ${vn(shown)} tấn`, CMP, ai,
        `${b} kg = ${vn(b / 1000)} tấn → ${a} tấn ${b} kg = ${vn(val)} tấn.\n${vn(val)} ${CMP[ai]} ${vn(shown)}.`, 0.25);
    },
  },
  dtdau: {
    topicId: 'dien-tich',
    points: 0.25,
    make: (id, r) => {
      const k = r.int(11, 99) / 10;
      const m = r.pick([k * 100000, k * 1000000, k * 10000]);
      const ai = cmpIndex(m, k * 1000000);
      return fixedMc(id, 'dien-tich', `Điền dấu thích hợp: ${vn(m)} m² … ${vn(k)} km²`, CMP, ai,
        `1 km² = 1 000 000 m² → ${vn(k)} km² = ${vn(k * 1000000)} m².\n${vn(m)} m² ${CMP[ai]} ${vn(k)} km².`, 0.25);
    },
  },
  ssx: {
    topicId: 'so-sanh-stp',
    points: 0.25,
    make: (id, r) => {
      const n = r.int(2, 99);
      const a = fix(n - 1 + r.int(11, 98) / 100);
      const b = fix(n + r.int(1, 98) / 100);
      return input(id, 'so-sanh-stp', `Tìm số tự nhiên x, biết: ${vn(a)} < x < ${vn(b)}`, n,
        `Số tự nhiên lớn hơn ${vn(a)} bé nhất là ${n}; ${n} < ${vn(b)} và ${n + 1} > ${vn(b)}.\nVậy x = ${n}.`, 0.25);
    },
  },
  // --- Lời văn: thửa ruộng hình thang → sản lượng (2 câu liền nhau, 1 + 1 điểm) ---
  rt: {
    topicId: 'dien-tich-nang-suat',
    points: 1,
    make: (id, r) => {
      const [p, q] = r.pick([[3, 4], [2, 3], [3, 5], [4, 5], [5, 7]] as const);
      const L = q * r.int(4, 16);
      const B = (L * p) / q;
      const tbc = r.int(0, 2) === 0;
      const h = tbc ? (L + B) / 2 : r.int(12, 40);
      const S = ((L + B) * h) / 2;
      const [k, per] = r.pick([[10, r.int(6, 9)], [100, r.int(50, 75)], [5, r.int(3, 4)], [2, r.int(1, 2) + 0.5]] as const);
      const crop = r.pick(['thóc', 'ngô', 'khoai', 'lạc']);
      const kg = (S / k) * per;
      const [unit, div] = r.pick([['kg', 1], ['tạ', 100], ['tấn', 1000]] as const);
      const a = input(`${id}a`, 'dien-tich-nang-suat',
        `Một thửa ruộng hình thang có đáy lớn ${L} m, đáy bé bằng ${p}/${q} đáy lớn, chiều cao ${tbc ? 'bằng trung bình cộng hai đáy' : `${h} m`}. Tính diện tích thửa ruộng.`,
        S, `Đáy bé: ${L} × ${p} : ${q} = ${vn(B)} (m)\n${tbc ? `Chiều cao: (${L} + ${vn(B)}) : 2 = ${vn(h)} (m)\n` : ''}Diện tích: (${L} + ${vn(B)}) × ${vn(h)} : 2 = ${vn(S)} (m²).`, 1, 'm²');
      const b = input(`${id}b`, 'dien-tich-nang-suat',
        `Thửa ruộng ở câu trên có diện tích ${vn(S)} m². Cứ ${k} m² thu hoạch được ${vn(per)} kg ${crop}. Cả thửa ruộng thu hoạch được bao nhiêu ${unit} ${crop}?`,
        kg / div, `${vn(S)} m² gấp ${k} m² số lần: ${vn(S)} : ${k} = ${vn(S / k)} (lần)\nSố ${crop}: ${vn(S / k)} × ${vn(per)} = ${vn(kg)} (kg)${div > 1 ? ` = ${vn(kg / div)} ${unit}` : ''}.`, 1, unit);
      return [a, b];
    },
  },
  // --- Lời văn khác (1 điểm) ---
  lvth: {
    topicId: 'tong-hieu',
    points: 1,
    make: (id, r) => {
      if (r.int(0, 1) === 0) {
        const W = r.int(8, 30);
        const D = W + r.int(3, 20);
        return input(id, 'tong-hieu', `Một mảnh vườn hình chữ nhật có chu vi ${2 * (D + W)} m, chiều dài hơn chiều rộng ${D - W} m. Tính diện tích mảnh vườn.`, D * W,
          `Nửa chu vi (dài + rộng): ${2 * (D + W)} : 2 = ${D + W} (m)\nChiều dài: (${D + W} + ${D - W}) : 2 = ${D} (m)\nChiều rộng: ${D} – ${D - W} = ${W} (m)\nDiện tích: ${D} × ${W} = ${D * W} (m²).`, 1, 'm²');
      }
      const day = r.int(20, 60);
      const h = day + r.int(5, 25);
      return input(id, 'tong-hieu', `Một lá cờ hình tam giác có tổng độ dài đáy và chiều cao tương ứng là ${day + h} cm, độ dài đáy kém chiều cao ${h - day} cm. Tính diện tích lá cờ.`, (day * h) / 2,
        `Chiều cao: (${day + h} + ${h - day}) : 2 = ${h} (cm)\nĐáy: ${h} – ${h - day} = ${day} (cm)\nDiện tích: ${day} × ${h} : 2 = ${vn((day * h) / 2)} (cm²).`, 1, 'cm²');
    },
  },
  lvtb: {
    topicId: 'trung-binh-cong',
    points: 1,
    make: (id, r) => {
      if (r.int(0, 1) === 0) {
        const avg = dec(r, 15, 30, 1);
        const T = fix(avg * 3 + dec(r, 10, 40, 1));
        return input(id, 'trung-binh-cong', `Tổng của 4 số là ${vn(T)}. Trung bình cộng của 3 số đầu là ${vn(avg)}. Tìm số thứ tư.`, T - avg * 3,
          `Tổng 3 số đầu: ${vn(avg)} × 3 = ${vn(avg * 3)}\nSố thứ tư: ${vn(T)} – ${vn(avg * 3)} = ${vn(T - avg * 3)}.`, 1);
      }
      const n = r.pick([3, 4]);
      const avg = r.int(30, 60) * 100;
      const parts = Array.from({ length: n - 1 }, () => avg + r.int(-9, 9) * 100);
      const last = avg * n - parts.reduce((s, x) => s + x, 0);
      const kgText = (kg: number) => (kg % 1000 ? `${Math.floor(kg / 1000)} tấn ${kg % 1000} kg` : `${kg / 1000} tấn`);
      return input(id, 'trung-binh-cong',
        `Một kho nhập hàng ${n} lần, trung bình mỗi lần ${kgText(avg)}. ${parts.map((p, i) => `Lần ${i + 1} nhập ${kgText(p)}`).join(', ')}. Lần ${n} nhập bao nhiêu tấn?`,
        last / 1000,
        `Tổng ${n} lần: ${vn(avg / 1000)} × ${n} = ${vn((avg * n) / 1000)} (tấn)\n${n - 1} lần đầu: ${parts.map((p) => vn(p / 1000)).join(' + ')} = ${vn((avg * n - last) / 1000)} (tấn)\nLần ${n}: ${vn((avg * n) / 1000)} – ${vn((avg * n - last) / 1000)} = ${vn(last / 1000)} (tấn).`, 1, 'tấn');
    },
  },
  lvti: {
    topicId: 'tong-ti',
    points: 1,
    make: (id, r) => {
      const [p, q] = r.pick([[2, 5], [3, 4], [2, 3], [3, 5], [4, 5]] as const);
      if (r.int(0, 1) === 0) {
        const D = q * r.int(2, 8) + r.pick([0, 0.5 * q]);
        const W = (D * p) / q;
        return input(id, 'tong-ti', `Một hình chữ nhật có chiều dài ${vn(D)} cm, chiều rộng bằng ${p}/${q} chiều dài. Tính diện tích hình chữ nhật đó.`, D * W,
          `Chiều rộng: ${vn(D)} × ${p} : ${q} = ${vn(W)} (cm)\nDiện tích: ${vn(D)} × ${vn(W)} = ${vn(D * W)} (cm²).`, 1, 'cm²');
      }
      const unit = r.int(3, 30);
      const total = unit * (p + q);
      return input(id, 'tong-ti', `Hai thùng có tất cả ${total} l dầu. Số dầu ở thùng thứ nhất bằng ${p}/${q} số dầu ở thùng thứ hai. Thùng thứ hai có bao nhiêu lít dầu?`, unit * q,
        `Tổng số phần bằng nhau: ${p} + ${q} = ${p + q} (phần)\nGiá trị 1 phần: ${total} : ${p + q} = ${unit} (l)\nThùng thứ hai: ${unit} × ${q} = ${unit * q} (l).`, 1, 'l');
    },
  },
  lvrv: {
    topicId: 'rut-ve-don-vi',
    points: 1,
    make: (id, r) => {
      const price = r.int(30, 95) * 1000;
      const a = r.int(3, 9);
      const b = dec(r, 2, 12, 1);
      const money = vn;
      return input(id, 'rut-ve-don-vi', `Mua ${a} m vải phải trả ${money(price * a)} đồng. Hỏi mua ${vn(b)} m vải cùng loại phải trả bao nhiêu tiền?`, price * b,
        `Giá 1 m vải: ${money(price * a)} : ${a} = ${money(price)} (đồng)\nMua ${vn(b)} m: ${money(price)} × ${vn(b)} = ${money(price * b)} (đồng).`, 1, 'đồng');
    },
  },
  lvmb: {
    topicId: 'mua-ban-con-lai',
    points: 1,
    make: (id, r) => {
      if (r.int(0, 1) === 0) {
        const n = r.int(3, 9);
        const d = dec(r, 1, 3, 2);
        const L = Math.ceil(n * d) + r.int(2, 15);
        return input(id, 'mua-ban-con-lai', `Một cuộn dây điện dài ${L} m. Người ta cắt ra ${n} đoạn, mỗi đoạn dài ${vn(d)} m. Cuộn dây điện còn lại bao nhiêu mét?`, L - n * d,
          `Đã cắt: ${vn(d)} × ${n} = ${vn(n * d)} (m)\nCòn lại: ${L} – ${vn(n * d)} = ${vn(L - n * d)} (m).`, 1, 'm');
      }
      const T = r.int(60, 150);
      const x = dec(r, 10, 30, 1);
      const y = dec(r, 10, 30, 2);
      return input(id, 'mua-ban-con-lai', `Một cửa hàng có ${T} kg gạo. Ngày đầu bán ${vn(x)} kg, ngày thứ hai bán ${vn(y)} kg. Cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, T - x - y,
          `Hai ngày bán: ${vn(x)} + ${vn(y)} = ${vn(x + y)} (kg)\nCòn lại: ${T} – ${vn(x + y)} = ${vn(T - x - y)} (kg).`, 1, 'kg');
    },
  },
  lvkt: {
    topicId: 'tang-giam-kich-thuoc',
    points: 1,
    make: (id, r) => {
      const h = r.int(4, 16);
      const b = r.int(6, 24);
      const d = r.int(2, 6);
      const S = (b * h) / 2;
      const S2 = ((b + d) * h) / 2;
      const askBase = r.int(0, 1) === 0;
      return input(id, 'tang-giam-kich-thuoc',
        `Một hình tam giác có diện tích ${vn(S)} cm². Nếu tăng độ dài đáy thêm ${d} cm và giữ nguyên chiều cao thì diện tích là ${vn(S2)} cm². Tính ${askBase ? 'độ dài đáy ban đầu' : 'chiều cao của tam giác'}.`,
        askBase ? b : h,
        `Diện tích tăng thêm: ${vn(S2)} – ${vn(S)} = ${vn(S2 - S)} (cm²) – là tam giác có đáy ${d} cm, CÙNG chiều cao.\nChiều cao: ${vn(S2 - S)} × 2 : ${d} = ${h} (cm)${askBase ? `\nĐáy ban đầu: ${vn(S)} × 2 : ${h} = ${b} (cm).` : '.'}`, 1, 'cm');
    },
  },
  // --- Hình học tự luận (0,5 điểm) ---
  hgrb: {
    topicId: 'hinh-ghep',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(4, 9) * 10;
      const b = r.int(1, a / 10 - 2) * 10;
      if (r.int(0, 1) === 0)
        return input(id, 'hinh-ghep', `Tấm thảm gồm một hình chữ nhật dài ${a} cm, rộng ${b} cm và hai nửa hình tròn đường kính ${b} cm ghép ở hai đầu (hai chiều rộng). Tính chu vi tấm thảm.`,
          2 * a + b * 3.14, `Hai nửa hình tròn = một hình tròn đường kính ${b} cm: ${b} × 3,14 = ${vn(b * 3.14)} (cm)\nChu vi tấm thảm (không tính hai chiều rộng): ${a} × 2 + ${vn(b * 3.14)} = ${vn(2 * a + b * 3.14)} (cm).`, 0.5, 'cm');
      const rr = b / 2;
      return input(id, 'hinh-ghep', `Tấm thảm gồm một hình chữ nhật dài ${a} cm, rộng ${b} cm và hai nửa hình tròn đường kính ${b} cm ghép ở hai đầu (hai chiều rộng). Tính diện tích tấm thảm.`,
        a * b + rr * rr * 3.14, `Hình chữ nhật: ${a} × ${b} = ${a * b} (cm²)\nHai nửa hình tròn = một hình tròn bán kính ${rr} cm: ${rr} × ${rr} × 3,14 = ${vn(rr * rr * 3.14)} (cm²)\nDiện tích: ${a * b} + ${vn(rr * rr * 3.14)} = ${vn(a * b + rr * rr * 3.14)} (cm²).`, 0.5, 'cm²');
    },
  },
  hgbh: {
    topicId: 'hinh-ghep',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(3, 15);
      return input(id, 'hinh-ghep', `Một sợi dây thép được uốn thành hình bông hoa gồm 4 nửa hình tròn dựng trên 4 cạnh của một hình vuông cạnh ${a} cm. Tính độ dài sợi dây thép.`,
        2 * a * 3.14, `4 nửa hình tròn đường kính ${a} cm = 2 hình tròn đường kính ${a} cm.\nĐộ dài dây: ${a} × 3,14 × 2 = ${vn(2 * a * 3.14)} (cm).`, 0.5, 'cm');
    },
  },
  trcv: {
    topicId: 'hinh-tron',
    points: 0.5,
    make: (id, r) => {
      const rr = r.int(2, 12) + r.pick([0, 0.5]);
      const C = 2 * rr * 3.14;
      return input(id, 'hinh-tron', `Một hình tròn có chu vi là ${vn(C)} cm. Tính diện tích hình tròn đó.`, rr * rr * 3.14,
        `Bán kính: ${vn(C)} : 3,14 : 2 = ${vn(rr)} (cm)\nDiện tích: ${vn(rr)} × ${vn(rr)} × 3,14 = ${vn(rr * rr * 3.14)} (cm²).`, 0.5, 'cm²');
    },
  },
  htin: {
    topicId: 'hinh-thang',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(8, 24) + r.pick([0, 0.5]);
      const b = fix(a - 2 * r.int(1, 3));
      const h = (a + b) / 2;
      return input(id, 'hinh-thang', `Một hình thang có đáy lớn ${vn(a)} m, đáy bé ${vn(b)} m, chiều cao bằng trung bình cộng hai đáy. Tính diện tích hình thang.`, ((a + b) * h) / 2,
        `Chiều cao: (${vn(a)} + ${vn(b)}) : 2 = ${vn(h)} (m)\nDiện tích: (${vn(a)} + ${vn(b)}) × ${vn(h)} : 2 = ${vn(((a + b) * h) / 2)} (m²).`, 0.5, 'm²');
    },
  },
  tgin: {
    topicId: 'tam-giac',
    points: 0.5,
    make: (id, r) => {
      const a = r.int(12, 30);
      const b = r.int(4, a - 4);
      return input(id, 'tam-giac', `Hình chữ nhật ABCD có chiều dài ${a} cm, chiều rộng ${b} cm. Điểm E nằm bất kì trên cạnh AB. Tính diện tích hình tam giác EDC.`, (a * b) / 2,
        `Tam giác EDC có đáy DC = ${a} cm, chiều cao bằng chiều rộng ${b} cm (dù E ở đâu trên AB).\nDiện tích: ${a} × ${b} : 2 = ${vn((a * b) / 2)} (cm²) – bằng nửa hình chữ nhật.`, 0.5, 'cm²');
    },
  },
  // --- Tính thuận tiện (0,5 điểm) ---
  tttt: {
    topicId: 'tinh-toan',
    points: 0.5,
    make: (id, r) => {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const a = dec(r, 1, 9, 2);
        const b = dec(r, 1, 8, 1);
        const c = fix(10 - b);
        return input(id, 'tinh-toan', `Tính bằng cách thuận tiện: ${vn(a)} × ${vn(b)} + ${vn(a)} × ${vn(c)}`, a * 10,
          `= ${vn(a)} × (${vn(b)} + ${vn(c)}) = ${vn(a)} × 10 = ${vn(a * 10)}.`, 0.5);
      }
      if (kind === 1) {
        const x = dec(r, 1, 9, 1);
        return input(id, 'tinh-toan', `Tính bằng cách thuận tiện nhất: ${vn(x)} × 20 – 100 × ${vn(x / 10)}`, x * 10,
          `100 × ${vn(x / 10)} = 10 × ${vn(x)} → ${vn(x)} × 20 – ${vn(x)} × 10 = ${vn(x)} × (20 – 10) = ${vn(x)} × 10 = ${vn(x * 10)}.`, 0.5);
      }
      if (kind === 2) {
        const a = dec(r, 1, 9, 2);
        return input(id, 'tinh-toan', `Tính bằng cách thuận tiện nhất: ${vn(a)} : 0,5 + ${vn(a)} + ${vn(a)} × 7`, a * 10,
          `Chia cho 0,5 là nhân với 2: = ${vn(a)} × 2 + ${vn(a)} × 1 + ${vn(a)} × 7 = ${vn(a)} × (2 + 1 + 7) = ${vn(a)} × 10 = ${vn(a * 10)}.`, 0.5);
      }
      const a = dec(r, 1, 9, 2);
      const b = dec(r, 10, 80, 2);
      const c = fix(99 - b);
      return input(id, 'tinh-toan', `Tính bằng cách thuận tiện: ${vn(a)} × ${vn(b)} + ${vn(c)} × ${vn(a)} + ${vn(a)}`, a * 100,
        `= ${vn(a)} × (${vn(b)} + ${vn(c)} + 1) = ${vn(a)} × 100 = ${vn(a * 100)}.`, 0.5);
    },
  },
};

/**
 * Cấu trúc 21 câu – theo đúng thứ tự & dạng của đề Đại Kim, tổng 10 điểm.
 * Mỗi ô có danh sách dạng; ô có nhiều CHỦ ĐỀ là ô "linh hoạt" – chọn theo câu sai ở đề Đại Kim (src/lib/mock.ts).
 */
export const MOCK_BLUEPRINT: { part: 1 | 2; label: string; forms: string[] }[] = [
  { part: 1, label: 'Cấu tạo số thập phân', forms: ['dvgt', 'dvct', 'dvh'] },
  { part: 1, label: 'Hỗn số, phân số → số thập phân', forms: ['psh', 'psp'] },
  { part: 1, label: 'Làm tròn', forms: ['ltr', 'ltc'] },
  { part: 1, label: 'Đơn vị đo diện tích', forms: ['dtkm', 'dtha', 'dtvu'] },
  // 3 câu hình học trắc nghiệm: tam giác / hình tròn / hình thang – dạng hay sai được ra tối đa 2 câu
  ...[1, 2, 3].map(() => ({ part: 1 as const, label: 'Hình học (trắc nghiệm)', forms: ['tgs', 'tgd', 'tgv', 'trbx', 'trbk', 'trgl', 'hts', 'htd'] })),
  { part: 1, label: 'Tính nhẩm, Đúng/Sai', forms: ['ttds', 'ttnv', 'ttgb'] },
  { part: 2, label: 'Đặt tính – cộng', forms: ['cong'] },
  { part: 2, label: 'Đặt tính – trừ', forms: ['tru'] },
  { part: 2, label: 'Đặt tính – nhân', forms: ['nhan'] },
  { part: 2, label: 'Đặt tính – chia', forms: ['chia'] },
  { part: 2, label: 'Nhân, chia với 0,1; 0,01…', forms: ['tt01'] },
  { part: 2, label: 'Đổi đơn vị', forms: ['dtdoi', 'ddtan', 'ddkm'] },
  { part: 2, label: 'Điền dấu so sánh', forms: ['ssdau', 'dddau', 'dtdau'] },
  { part: 2, label: 'Tìm số tự nhiên x', forms: ['ssx'] },
  { part: 2, label: 'Thửa ruộng hình thang (2 câu)', forms: ['rt'] },
  { part: 2, label: 'Lời văn', forms: ['lvth', 'lvtb', 'lvti', 'lvrv', 'lvmb', 'lvkt'] },
  { part: 2, label: 'Hình học tự luận', forms: ['hgrb', 'hgbh', 'trcv', 'htin', 'tgin'] },
  { part: 2, label: 'Tính thuận tiện', forms: ['tttt'] },
];

/** Các bộ câu của từng dạng (mỗi bộ 1 câu; dạng `rt` 2 câu liền nhau); trùng đề bài trong cùng dạng thì bỏ */
export const POOL_GROUPS: Record<string, Question[][]> = {};
for (const [form, def] of Object.entries(FORMS)) {
  const seen = new Set<string>();
  const groups: Question[][] = [];
  for (let n = 1; n <= VARIANTS; n++) {
    const id = `${POOL_PREFIX}${form}-${n}`;
    const made = def.make(id, rand(id));
    const list = Array.isArray(made) ? made : [made];
    const key = list.map((q) => q.prompt).join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    groups.push(list);
  }
  POOL_GROUPS[form] = groups;
}

export const FORM_TOPIC: Record<string, TopicId> = Object.fromEntries(Object.entries(FORMS).map(([k, f]) => [k, f.topicId]));
/** Chủ đề nằm ở ô linh hoạt (ô có nhiều chủ đề) – chỉ những chủ đề này được ưu tiên theo câu sai Đại Kim */
export const FLEX_TOPICS = new Set<TopicId>(
  MOCK_BLUEPRINT.filter((slot) => new Set(slot.forms.map((f) => FORMS[f].topicId)).size > 1).flatMap((slot) => slot.forms.map((f) => FORMS[f].topicId)),
);
export const FORM_POINTS: Record<string, number> = Object.fromEntries(Object.entries(FORMS).map(([k, f]) => [k, f.points]));
export const MOCK_POOL: Question[] = Object.values(POOL_GROUPS).flat(2);
