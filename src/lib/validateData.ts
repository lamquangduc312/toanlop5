/**
 * Kiểm tra toàn bộ ngân hàng câu hỏi và đề thi trước khi đưa lên web.
 * Chạy bằng:  npm run check   (tự động chạy trong npm run sync)
 */
import { FIGURES } from '../figures';
import { EXAMS, LEARNING_PATH, MISTAKE_TAGS, QUESTION_MAP, QUESTIONS, TOPICS } from '../mockData';
import { PASSAGES } from '../tiengViet';
import { MISTAKES, mistakeCoverage } from './mistakes';
import type { TopicId } from '../types';
import { isCorrect, questionPoints } from './grading';
import { FORM_POINTS, isPoolQuestion, MOCK_BLUEPRINT, POOL_GROUPS } from '../mockPool';
import { DAI_KIM_QUESTION_IDS } from './session';
import { TA_VOCAB_LIST } from './taVocab';
import { ruleOfQuestion } from '../ta/phonics';
import { regionNames } from '../ls/map';
import { SCREEN_ELEMENTS } from '../th/screens';

/** Tiền tố mã câu hỏi theo chủ đề – mã câu mới nên theo đúng quy ước này */
export const ID_PREFIX: Record<TopicId, string> = {
  'doc-viet-stp': 'dv',
  'so-sanh-stp': 'ss',
  'lam-tron': 'lt',
  'phan-so-tp': 'ps',
  'phep-tinh-ps': 'pt',
  'doi-don-vi': 'dd',
  'dien-tich': 'dt',
  'tinh-toan': 'tt',
  'loi-van': 'lv',
  'tong-hieu': 'lv',
  'trung-binh-cong': 'lv',
  'tong-ti': 'lv',
  'rut-ve-don-vi': 'lv',
  'dien-tich-nang-suat': 'lv',
  'mua-ban-con-lai': 'lv',
  'tang-giam-kich-thuoc': 'lv',
  'hinh-hoc': 'hh',
  'tam-giac': 'hh',
  'ti-so-dien-tich': 'hh',
  'hinh-thang': 'hh',
  'hinh-tron': 'hh',
  'hinh-ghep': 'hh',
  'hinh-khoi': 'hk',
  // Toán HK2
  'ti-so-phan-tram': 'tp',
  'don-vi-thoi-gian': 'tg',
  'chuyen-dong-deu': 'cd',
  'thong-ke-xac-suat': 'tk',
  'hinh-khoi-hk2': 'hkh',
  // Toán ĐGNL vào 6
  'v6-so-hoc': 'v6s',
  'v6-hinh-hoc': 'v6h',
  'v6-loi-van': 'v6l',
  'v6-logic': 'v6g',
  // Tiếng Việt
  'tv-doc-hieu': 'dh',
  'tv-dong-nghia': 'dng',
  'tv-da-nghia': 'dan',
  'tv-tu-loai': 'tl',
  'tv-gach-ngang': 'gn',
  'tv-diep-tu': 'dp',
  'tv-doan-van': 'vd',
  'tv-cau-ghep': 'cg',
  'tv-lien-ket': 'lk',
  'tv-viet-hoa': 'vh',
  // Khoa học
  'kh-chat': 'khc',
  'kh-nang-luong': 'khn',
  'kh-sinh-san': 'khs',
  // Công nghệ
  'cn-doi-song': 'cnd',
  'cn-sang-che': 'cns',
  'cn-thiet-ke': 'cnt',
  'cn-dien-thoai': 'cnp',
  // Lịch sử và Địa lí
  'ls-dat-nuoc': 'lsd',
  'ls-quoc-gia': 'lsq',
  'ls-dung-nuoc': 'lsx',
  'ls-ban-do': 'lsb',
  // Tin học
  'th-may-tinh': 'thm',
  'th-tim-kiem': 'thk',
  'th-thu-muc': 'tht',
  'th-ban-quyen': 'thb',
  'th-soan-thao': 'ths',
  // Tiếng Anh
  'ta-tu-vung': 'tav',
  'ta-phat-am': 'tap',
  'ta-mau-cau': 'tam',
  'ta-dong-tu': 'tad',
  'ta-trong-am': 'tat',
  'ta-sap-xep': 'tas',
  'ta-sua-loi': 'tal',
  'ta-doc-hieu': 'tah',
  'ta-nghe': 'tag',
  'ta-noi': 'tak',
};

export interface ValidationReport {
  errors: string[];
  warnings: string[];
  questionCount: number;
  examCount: number;
  perTopic: { topic: string; count: number; nextId: string }[];
  /** Phương án nhiễu trắc nghiệm đã có nhãn lỗi (tay + tự động) */
  mistakeCoverage: { labelled: number; total: number };
}

export function validateData(): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const topicIds = new Set(TOPICS.map((t) => t.id));

  const seen = new Set<string>();
  for (const q of QUESTIONS) {
    const where = `Câu "${q.id}"`;
    if (seen.has(q.id)) errors.push(`${where}: mã câu bị TRÙNG – đổi sang mã khác.`);
    seen.add(q.id);

    if (!topicIds.has(q.topicId)) errors.push(`${where}: chủ đề "${q.topicId}" không tồn tại.`);
    // Câu sinh tự động từ bài mẫu đoạn văn (src/tv/doanVan.ts) có mã dạng vd-<bài>-…
    // Câu sinh tự động cho đề mô phỏng (src/mockPool.ts) có mã dạng mp-<dạng>-<n>
    // Câu sinh tự động từ thẻ học thuộc Khoa học / Công nghệ (src/kh/deCuong.ts, src/cn/deCuong.ts) có mã dạng dc-<thẻ>-…
    else if (!q.id.startsWith('vd-') && !q.id.startsWith('dc-') && !isPoolQuestion(q.id) && !new RegExp(`^${ID_PREFIX[q.topicId]}\\d+[a-z]?$`).test(q.id))
      warnings.push(`${where}: mã nên bắt đầu bằng "${ID_PREFIX[q.topicId]}" cho chủ đề ${q.topicId}.`);

    if ((q.topicId === 'ta-phat-am' || q.topicId === 'ta-trong-am') && !ruleOfQuestion(q.id)) errors.push(`${where}: chưa gắn quy tắc Đánh vần – thêm mã vào RULE_QUESTIONS (src/ta/phonics.ts).`);
    if (!q.prompt.trim()) errors.push(`${where}: thiếu đề bài.`);
    if (!q.explanation.trim()) errors.push(`${where}: thiếu hướng dẫn giải.`);
    if (!q.source.trim()) warnings.push(`${where}: thiếu nguồn đề.`);
    if (q.points != null && !(q.points > 0)) errors.push(`${where}: điểm phải lớn hơn 0.`);
    if (q.figure != null && !FIGURES[q.figure]) errors.push(`${where}: không có hình "${q.figure}" trong src/figures.ts.`);
    if (q.passage != null && !PASSAGES[q.passage]) errors.push(`${where}: không có bài đọc "${q.passage}".`);

    if (q.type === 'mc') {
      if (q.map) {
        const names = new Set(regionNames(q.map));
        q.options.filter((o) => !names.has(o)).forEach((o) => errors.push(`${where}: câu bản đồ – "${o}" không phải tên vùng của lớp bản đồ "${q.map}" (src/ls/map.ts).`));
      }
      if (q.screen) {
        const names = new Set(SCREEN_ELEMENTS[q.screen] ?? []);
        q.options.filter((o) => !names.has(o)).forEach((o) => errors.push(`${where}: câu màn hình – "${o}" không phải tên nút của màn hình "${q.screen}" (src/th/screens.ts).`));
      }
      if (q.options.length < 2) errors.push(`${where}: trắc nghiệm cần ít nhất 2 phương án.`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length)
        errors.push(`${where}: đáp án đúng phải là 0 (A) đến ${q.options.length - 1} (${String.fromCharCode(64 + q.options.length)}).`);
      if (new Set(q.options.map((o) => o.trim())).size !== q.options.length) warnings.push(`${where}: có 2 phương án giống hệt nhau.`);
    } else if (q.type === 'order') {
      if (q.items.length < 2) errors.push(`${where}: câu sắp xếp cần ít nhất 2 thẻ.`);
      if (new Set(q.items).size !== q.items.length) errors.push(`${where}: các thẻ sắp xếp phải khác nhau.`);
    } else if (q.type === 'match') {
      if (q.pairs.length < 2) errors.push(`${where}: câu nối cột cần ít nhất 2 cặp.`);
      if (new Set(q.pairs.map((p) => p[0])).size !== q.pairs.length) errors.push(`${where}: vế trái của câu nối cột phải khác nhau.`);
    } else if (q.type === 'self') {
      if (!q.sampleAnswer.trim()) errors.push(`${where}: thiếu đáp án mẫu.`);
    } else {
      if (q.answers.length === 0 || q.answers.some((a) => !a.trim())) errors.push(`${where}: thiếu đáp án.`);
      else if (!isCorrect(q, q.answers[0])) errors.push(`${where}: đáp án "${q.answers[0]}" không tự chấm đúng được – kiểm tra cách viết.`);
      for (const a of q.answers) {
        if (/^\d+\.\d+$/.test(a.trim())) warnings.push(`${where}: đáp án "${a}" dùng dấu chấm – số thập phân nên viết dấu phẩy (vd 0,75).`);
      }
    }
  }

  // Đề mô phỏng: 21 câu = 10 điểm, mỗi dạng đủ câu, câu sinh tự động KHÔNG trùng số liệu với câu Đại Kim
  const slotQuestions = MOCK_BLUEPRINT.reduce((n, slot) => n + (POOL_GROUPS[slot.forms[0]]?.[0]?.length ?? 0), 0);
  const slotPoints = MOCK_BLUEPRINT.reduce((n, slot) => n + (POOL_GROUPS[slot.forms[0]]?.[0] ?? []).reduce((m, q) => m + questionPoints(q), 0), 0);
  if (slotQuestions !== 21) errors.push(`Đề mô phỏng: cấu trúc có ${slotQuestions} câu (cần 21).`);
  if (Math.abs(slotPoints - 10) > 1e-9) errors.push(`Đề mô phỏng: tổng ${slotPoints} điểm (cần 10).`);
  for (const slot of MOCK_BLUEPRINT)
    for (const f of slot.forms) {
      if (!POOL_GROUPS[f]?.length) errors.push(`Đề mô phỏng: dạng "${f}" không có câu.`);
      else if (POOL_GROUPS[f].length < 4) warnings.push(`Đề mô phỏng: dạng "${f}" chỉ có ${POOL_GROUPS[f].length} câu khác nhau.`);
      if (POOL_GROUPS[f]?.some((g) => g.some((q) => questionPoints(q) !== FORM_POINTS[f]))) errors.push(`Đề mô phỏng: dạng "${f}" lệch điểm.`);
    }
  // Hằng số dùng chung của mọi đề (0,1; 3,14; 100…) không tính là trùng số liệu
  const COMMON_NUMBERS = new Set(['0,1', '0,01', '0,001', '0,5', '0,25', '0,75', '3,14', '100', '1000', '10000', '10 000']);
  const keyNumbers = (text: string) =>
    new Set((text.match(/\d[\d ]*(?:,\d+)?/g) ?? []).map((m) => m.replace(/\s/g, '')).filter((n) => (n.length >= 3 || n.includes(',')) && !COMMON_NUMBERS.has(n)));
  const daiKim = QUESTIONS.filter((q) => DAI_KIM_QUESTION_IDS.has(q.id)).map((q) => ({ id: q.id, nums: keyNumbers(q.prompt) }));
  for (const q of QUESTIONS.filter((x) => isPoolQuestion(x.id))) {
    const nums = keyNumbers(q.prompt);
    const hit = daiKim.find((d) => [...d.nums].filter((n) => nums.has(n)).length >= 2);
    if (hit) errors.push(`Câu "${q.id}" trùng số liệu với câu Đại Kim "${hit.id}" – đổi cách sinh số của dạng này.`);
  }

  // Lộ trình học: mỗi chủ đề có mặt đúng một lần
  const inPath = LEARNING_PATH.flatMap((s) => s.topics);
  for (const t of TOPICS) {
    const n = inPath.filter((id) => id === t.id).length;
    if (n !== 1) errors.push(`Chủ đề "${t.id}" có ${n} lần trong LEARNING_PATH (cần đúng 1 lần).`);
  }
  for (const id of inPath) if (!topicIds.has(id)) errors.push(`LEARNING_PATH có chủ đề lạ "${id}".`);

  // Nhãn lỗi gắn tay
  for (const [id, tags] of Object.entries(MISTAKE_TAGS)) {
    const q = QUESTIONS.find((x) => x.id === id);
    if (!q) {
      errors.push(`MISTAKE_TAGS: không có câu "${id}".`);
      continue;
    }
    for (const [key, m] of Object.entries(tags)) {
      if (!MISTAKES[m]) errors.push(`MISTAKE_TAGS ${id}: loại lỗi "${m}" không tồn tại.`);
      if (q.type === 'mc' && !(Number(key) >= 0 && Number(key) < q.options.length && Number(key) !== q.answer))
        errors.push(`MISTAKE_TAGS ${id}: "${key}" phải là chỉ số một phương án SAI (0 – ${q.options.length - 1}).`);
    }
  }

  const examIds = new Set<string>();
  for (const e of EXAMS) {
    const where = `Đề "${e.id}"`;
    if (examIds.has(e.id)) errors.push(`${where}: mã đề bị TRÙNG.`);
    examIds.add(e.id);
    if (!/^[a-z0-9-]+$/.test(e.id)) errors.push(`${where}: mã đề chỉ dùng chữ thường không dấu, số và dấu gạch ngang.`);
    if (e.durationMin <= 0) errors.push(`${where}: thời gian làm bài phải lớn hơn 0.`);
    const missing = e.questionIds.filter((id) => !seen.has(id));
    if (missing.length) errors.push(`${where}: không tìm thấy câu ${missing.join(', ')}.`);
    const dup = e.questionIds.filter((id, i) => e.questionIds.indexOf(id) !== i);
    if (dup.length) errors.push(`${where}: câu bị lặp trong đề: ${[...new Set(dup)].join(', ')}.`);
    const selfIds = e.questionIds.filter((id) => QUESTION_MAP[id]?.type === 'self');
    if (selfIds.length) errors.push(`${where}: câu tự luận tự chấm không được đưa vào đề có giờ: ${selfIds.join(', ')}.`);
    if (e.questionIds.length < 6 || e.questionIds.length > 25)
      warnings.push(`${where}: có ${e.questionIds.length} câu (đề 40 phút thường 10 – 18 câu).`);
  }

  const perTopic = TOPICS.map((t) => {
    const prefix = ID_PREFIX[t.id];
    // Các dạng lời văn (lv) / hình học (hh) dùng chung tiền tố → mã mới tính trên toàn bộ câu cùng tiền tố
    const nums = QUESTIONS.filter((q) => ID_PREFIX[q.topicId] === prefix)
      .map((q) => Number(q.id.match(new RegExp(`^${prefix}(\\d+)`))?.[1] ?? 0));
    return {
      topic: `${t.emoji} ${t.name}`,
      count: QUESTIONS.filter((q) => q.topicId === t.id).length,
      nextId: `${prefix}${Math.max(0, ...nums) + 1}`,
    };
  });

  // Câu ví dụ của từ vựng Tiếng Anh
  for (const v of TA_VOCAB_LIST)
    if (!v.example?.[0].toLowerCase().includes(v.word.toLowerCase()) || !v.example[1]) errors.push(`Từ vựng "${v.word}": thiếu câu ví dụ hoặc câu không chứa từ (src/ta/examples.ts).`);

  return { errors, warnings, questionCount: QUESTIONS.length, examCount: EXAMS.length, perTopic, mistakeCoverage: mistakeCoverage(QUESTIONS) };
}
