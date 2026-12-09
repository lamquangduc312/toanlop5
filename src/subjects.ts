import type { Subject } from './types';

/** Thông tin hiển thị của từng môn */
export interface SubjectInfo {
  id: Subject;
  name: string;
  emoji: string;
  /** Thời gian làm đề (phút) – theo đề thật của môn */
  examMin: number;
  /** Mẹo nhỏ trên khung "Làm cả đề" */
  examTips: string[];
  /** Lời nhắc trước khi nộp bài */
  submitHint: string;
  /** Màu nút chọn môn khi đang chọn */
  active: string;
}

export const SUBJECTS: Record<Subject, SubjectInfo> = {
  toan: {
    id: 'toan',
    name: 'Toán',
    emoji: '🔢',
    examMin: 40,
    examTips: ['🧘 Đọc kĩ đề', '🔁 Đổi cùng đơn vị', '🔍 Dò lại dấu phẩy'],
    submitHint: 'Em đã dò lại đơn vị và dấu phẩy chưa?',
    active: 'border-pink-700 bg-pink-500 text-white',
  },
  tv: {
    id: 'tv',
    name: 'Tiếng Việt',
    emoji: '📖',
    examMin: 30,
    examTips: ['📖 Đọc kĩ bài đọc', '🔎 Tìm ý ngay trong bài', '✍️ Viết hoa đầu câu, đủ dấu thanh'],
    submitHint: 'Em đã đọc lại bài đọc và dò chính tả chưa?',
    active: 'border-sky-700 bg-sky-500 text-white',
  },
  kh: {
    id: 'kh',
    name: 'Khoa học',
    emoji: '🔬',
    examMin: 35,
    examTips: ['🔎 Đọc kĩ từng ý Đúng/Sai', '🧪 Có chất mới = biến đổi hoá học', '⚡ An toàn điện trước, tiết kiệm sau'],
    submitHint: 'Em đã đọc lại từng ý Đúng/Sai chưa?',
    active: 'border-emerald-700 bg-emerald-500 text-white',
  },
};

export const SUBJECT_LIST: SubjectInfo[] = [SUBJECTS.toan, SUBJECTS.tv, SUBJECTS.kh];

const SUBJECT_KEY = 'toan5-ha-ngan:subject';

export function loadSubject(): Subject {
  try {
    const v = localStorage.getItem(SUBJECT_KEY);
    return v === 'tv' || v === 'kh' ? v : 'toan';
  } catch {
    return 'toan';
  }
}

export function saveSubject(s: Subject) {
  try {
    localStorage.setItem(SUBJECT_KEY, s);
  } catch {
    /* trình duyệt chặn lưu – bỏ qua */
  }
}
