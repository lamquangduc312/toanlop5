/**
 * Nhận dạng lỗi hay gặp từ câu trả lời sai.
 *  1. Nhãn gắn tay trong câu hỏi (q.mistakes) – ưu tiên.
 *  2. Tự động theo quan hệ giữa số bé trả lời và đáp số đúng:
 *     gấp/bằng nửa → quên ": 2" (bài diện tích); gấp 2/4 lần ở hình tròn → nhầm bán kính – đường kính;
 *     lệch 10, 100, 1000… lần → sai dấu phẩy / đổi đơn vị; sai đúng một chữ số → quên nhớ, tính nhẩm.
 */
import type { MistakeId, Question, TopicId } from '../types';
import { answersEqual, parseVnNumber } from './grading';

export const MISTAKES: Record<MistakeId, { emoji: string; label: string; tip: string }> = {
  'chia-2': {
    emoji: '➗',
    label: 'Quên chia 2 (hoặc quên nhân 2)',
    tip: 'Tam giác, hình thang có “: 2”. Tìm chiều cao / đáy từ diện tích thì phải “× 2” trước rồi mới chia.',
  },
  'ban-kinh': {
    emoji: '⭕',
    label: 'Nhầm bán kính với đường kính',
    tip: 'Diện tích S = r × r × 3,14 dùng BÁN KÍNH. Đề cho đường kính thì lấy r = d : 2 trước.',
  },
  'dau-phay': {
    emoji: '🔟',
    label: 'Sai dấu phẩy / đổi đơn vị',
    tip: 'Đáp số lệch 10, 100, 1 000 lần: kiểm tra lại vị trí dấu phẩy và đổi về cùng đơn vị (m, dm, cm; m², dm², cm²…).',
  },
  'mot-chu-so': {
    emoji: '✏️',
    label: 'Sai một chữ số (quên nhớ, tính nhẩm)',
    tip: 'Đặt tính cẩn thận, nhớ 1 khi cộng/trừ/nhân có nhớ. Luôn thử lại bằng phép tính ngược.',
  },
  'chieu-cao': {
    emoji: '📐',
    label: 'Lấy cạnh bên làm chiều cao',
    tip: 'Chiều cao phải VUÔNG GÓC với đáy. Cạnh bên xiên không phải chiều cao.',
  },
  'ti-so': {
    emoji: '🔀',
    label: 'Lập sai tỉ số',
    tip: 'Đọc kĩ: so phần với CẢ hay phần với phần? Viết rõ hai tam giác chung đáy hay chung chiều cao.',
  },
  'rut-gon': {
    emoji: '🥧',
    label: 'Chưa rút gọn phân số',
    tip: 'Kết quả đúng giá trị nhưng chưa tối giản: chia cả tử và mẫu cho cùng một số đến khi không chia được nữa (10/12 = 5/6).',
  },
  'cong-thuc': {
    emoji: '📘',
    label: 'Nhầm công thức',
    tip: 'Phân biệt chu vi – diện tích; diện tích xung quanh – toàn phần – thể tích. Xem lại tab Công thức.',
  },
};

/** Chủ đề có tính diện tích (dễ quên ": 2") */
const AREA_TOPICS = new Set<TopicId>(['dien-tich', 'tam-giac', 'ti-so-dien-tich', 'hinh-thang', 'hinh-ghep', 'tang-giam-kich-thuoc', 'dien-tich-nang-suat']);

/** Lấy số từ phương án trắc nghiệm dạng "13,76 cm²", "315 000 đồng"; bỏ qua phương án là chữ / phân số / nhiều số */
function optionNumber(opt: string): number | null {
  const m = opt.trim().match(/^(-?\d[\d .]*(?:,\d+)?)\s*([^\d/]*)$/);
  return m ? parseVnNumber(m[1]) : null;
}

function expectedNumber(q: Question): number | null {
  if (q.type === 'mc') return optionNumber(q.options[q.answer] ?? '');
  return q.type === 'input' ? parseVnNumber(q.answers[0] ?? '') : null;
}

function givenNumber(q: Question, userAnswer: string): number | null {
  if (q.type === 'mc') {
    const idx = Number(userAnswer);
    return Number.isInteger(idx) ? optionNumber(q.options[idx] ?? '') : null;
  }
  return parseVnNumber(userAnswer);
}

/** Giá trị của phân số / hỗn số bé gõ: "10/12", "1 7/12" (null nếu không phải phân số) */
function fractionValue(raw: string): number | null {
  const m = raw.trim().match(/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/);
  if (!m || Number(m[3]) === 0) return null;
  return Number(m[1] ?? 0) + Number(m[2]) / Number(m[3]);
}

const near = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

/** Hai số chỉ khác nhau đúng một chữ số (cùng số chữ số sau dấu phẩy) */
function oneDigitOff(a: number, b: number): boolean {
  const dec = (x: number) => (String(x).split('.')[1] ?? '').length;
  const d = Math.min(6, Math.max(dec(a), dec(b)));
  const sa = Math.abs(a).toFixed(d);
  const sb = Math.abs(b).toFixed(d);
  if (sa.length !== sb.length || Math.sign(a) !== Math.sign(b)) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) diff += 1;
  return diff === 1;
}

export function detectMistake(q: Question, userAnswer: string): MistakeId | null {
  if (!userAnswer?.trim()) return null;
  // Chỉ nhận dạng lỗi cho câu trắc nghiệm / điền số (các dạng sắp xếp, nối cột, tự luận bỏ qua)
  if (q.type !== 'mc' && q.type !== 'input') return null;

  // 1. Nhãn gắn tay
  if (q.mistakes) {
    if (q.type === 'mc') {
      const tagged = q.mistakes[userAnswer.trim()];
      if (tagged) return tagged;
    } else {
      for (const [value, id] of Object.entries(q.mistakes)) if (answersEqual(value, userAnswer)) return id;
    }
  }

  // 2. Tự động
  // Phân số: đúng giá trị nhưng chưa tối giản (đáp án chuẩn luôn tối giản)
  if (q.type === 'input') {
    const want = fractionValue(q.answers[0] ?? '') ?? parseVnNumber(q.answers[0] ?? '');
    const gave = fractionValue(userAnswer);
    if (want !== null && gave !== null && near(want, gave)) return 'rut-gon';
  }
  const exp = expectedNumber(q);
  const got = givenNumber(q, userAnswer);
  if (exp === null || got === null || exp === 0 || got === 0 || near(exp, got)) return null;
  const r = got / exp;

  if (q.topicId === 'hinh-tron' && [2, 0.5, 4, 0.25].some((k) => near(r, k))) return 'ban-kinh';
  if (AREA_TOPICS.has(q.topicId) && (near(r, 2) || near(r, 0.5))) return 'chia-2';
  for (let k = 1; k <= 6; k++) {
    const p = 10 ** k;
    if (near(r, p) || near(r, 1 / p)) return 'dau-phay';
  }
  if (oneDigitOff(exp, got)) return 'mot-chu-so';
  return null;
}

/** Phương án nhiễu (trắc nghiệm) đã được gắn nhãn lỗi – tay hoặc tự động */
export function mistakeCoverage(questions: Question[]): { labelled: number; total: number } {
  let labelled = 0;
  let total = 0;
  for (const q of questions) {
    if (q.type !== 'mc') continue;
    q.options.forEach((_, i) => {
      if (i === q.answer) return;
      total += 1;
      if (detectMistake(q, String(i))) labelled += 1;
    });
  }
  return { labelled, total };
}
