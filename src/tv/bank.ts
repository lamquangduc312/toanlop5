/** Factory gọn để khai báo câu hỏi Tiếng Việt (dùng chung cho các file src/tv/*.ts) */
import type { InputQuestion, MatchQuestion, MCQuestion, OrderQuestion, Question, SelfQuestion, TopicId } from '../types';

export interface Passage {
  title: string;
  author?: string;
  /** Các đoạn văn cách nhau bằng \n (thơ: các khổ cách nhau bằng một dòng trống, mỗi câu thơ một dòng) */
  text: string;
  /** Bản dịch tiếng Việt (hiện sau khi trả lời câu hỏi Tiếng Anh) */
  translation?: string;
  /** Bài thơ – hiện theo khổ, không thụt đầu dòng */
  poem?: boolean;
}

/** Một nhóm đề: bài đọc + câu hỏi + danh sách đề [mã, tên, các mã câu] */
export interface TvSet {
  passages: Record<string, Passage>;
  questions: Question[];
  exams: [string, string, string[]][];
}

/**
 * Xáo thứ tự phương án cố định theo mã câu, để đáp án đúng không dồn vào A
 * (câu 2 phương án như Đúng/Sai hay "chọn 1 trong 2 từ" giữ nguyên thứ tự).
 */
function mixOptions(id: string, options: string[], answer: number): { options: string[]; answer: number } {
  if (options.length < 3) return { options, answer };
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rand = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const order = options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { options: order.map((i) => options[i]), answer: order.indexOf(answer) };
}

/** Bộ factory câu hỏi cho một chủ đề (dùng chung cho Tiếng Việt và Khoa học) */
export function bank(topicId: TopicId) {
  return {
    mc: (id: string, prompt: string, options: string[], answer: number, explanation: string, source: string, points?: number): MCQuestion => ({
      id, topicId, type: 'mc', prompt, ...mixOptions(id, options, answer), explanation, source, points,
    }),
    /** Đúng / Sai: 2 nút "Đúng" "Sai" – mỗi ý 0,25 điểm như đề gốc */
    tf: (id: string, statement: string, isTrue: boolean, explanation: string, source: string, points = 0.25): MCQuestion => ({
      id, topicId, type: 'mc', prompt: `Đúng hay sai?\n${statement}`, options: ['Đúng', 'Sai'], answer: isTrue ? 0 : 1, explanation, source, points,
    }),
    input: (id: string, prompt: string, answers: string | string[], explanation: string, source: string, points = 0.5): InputQuestion => ({
      id, topicId, type: 'input', prompt, answers: Array.isArray(answers) ? answers : [answers], explanation, source, points,
    }),
    order: (id: string, prompt: string, items: string[], explanation: string, source: string, points?: number): OrderQuestion => ({
      id, topicId, type: 'order', prompt, items, explanation, source, points,
    }),
    match: (id: string, prompt: string, pairs: [string, string][], explanation: string, source: string, points?: number): MatchQuestion => ({
      id, topicId, type: 'match', prompt, pairs, explanation, source, points,
    }),
    self: (id: string, prompt: string, sampleAnswer: string, explanation: string, source: string, points?: number): SelfQuestion => ({
      id, topicId, type: 'self', prompt, sampleAnswer, explanation, source, points,
    }),
  };
}

/** Gắn bài đọc cho câu hỏi */
export const pas = <T extends Question>(passage: string, q: T): T => ({ ...q, passage });

export const DH = bank('tv-doc-hieu');
export const DNG = bank('tv-dong-nghia');
export const DAN = bank('tv-da-nghia');
export const TL = bank('tv-tu-loai');
export const GN = bank('tv-gach-ngang');
export const DP = bank('tv-diep-tu');
export const VD = bank('tv-doan-van');

/** 4 tác dụng của dấu gạch ngang – thứ tự cố định dùng cho câu trắc nghiệm */
export const GN_OPTS = [
  'Đánh dấu lời nói trực tiếp của nhân vật.',
  'Đánh dấu bộ phận chú thích, giải thích.',
  'Đánh dấu các ý được liệt kê.',
  'Nối các từ ngữ trong một liên danh.',
];

export const src = (n: number) => `Đề luyện CK1 Tiếng Việt số ${n} – TH Đại Kim`;
