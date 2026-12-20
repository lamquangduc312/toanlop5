import type { MathTrack, Subject } from './types';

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
  cn: {
    id: 'cn',
    name: 'Công nghệ',
    emoji: '🛠️',
    examMin: 35,
    examTips: ['🔎 Đọc kĩ từng ý Nên/Không nên', '☎️ 113 Bắt trộm · 114 Bốc cháy · 115 Nằm viện', '✏️ Thiết kế: Ý – Vẽ – Làm – Sửa'],
    submitHint: 'Em đã đọc lại từng ý Nên/Không nên chưa?',
    active: 'border-orange-700 bg-orange-500 text-white',
  },
  ls: {
    id: 'ls',
    name: 'Lịch sử & Địa lí',
    emoji: '🌏',
    examMin: 35,
    examTips: ['🗺️ Trung – Lào – Cam', '📅 Trưng 40 · Triệu 248 · Lý Bí 542 · Bạch Đằng 938', '🏯 1010: Hoa Lư → Thăng Long'],
    submitHint: 'Em đã dò lại các năm và tên nhân vật chưa?',
    active: 'border-violet-700 bg-violet-500 text-white',
  },
  th: {
    id: 'th',
    name: 'Tin học',
    emoji: '💻',
    examMin: 40,
    examTips: ['🅱️ B đậm · I nghiêng · U gạch chân', '📁 Chuột phải → New → Folder', '💾 Ctrl + S để lưu'],
    submitHint: 'Em đã dò lại các bước và tên nút lệnh chưa?',
    active: 'border-indigo-700 bg-indigo-500 text-white',
  },
  ta: {
    id: 'ta',
    name: 'Tiếng Anh',
    emoji: '🔤',
    examMin: 35,
    examTips: ['🎧 Bấm 🔊 nghe lại được', '✏️ He / She + V-s · like + V-ing', '⏪ yesterday, last … → V-ed, was / were'],
    submitHint: 'Em đã dò lại chính tả và đuôi -s, -ing, -ed chưa?',
    active: 'border-red-700 bg-red-500 text-white',
  },
};

export const SUBJECT_LIST: SubjectInfo[] = [SUBJECTS.toan, SUBJECTS.tv, SUBJECTS.kh, SUBJECTS.cn, SUBJECTS.ls, SUBJECTS.th, SUBJECTS.ta];

const SUBJECT_KEY = 'toan5-ha-ngan:subject';

export function loadSubject(): Subject {
  try {
    const v = localStorage.getItem(SUBJECT_KEY);
    return v === 'tv' || v === 'kh' || v === 'cn' || v === 'ls' || v === 'th' || v === 'ta' ? v : 'toan';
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

export interface MathTrackInfo {
  id: MathTrack;
  label: string;
  short: string;
  emoji: string;
  examMin: number;
  active: string;
}

export const MATH_TRACKS: MathTrackInfo[] = [
  { id: 'hk1', label: 'Học kỳ 1', short: 'HK 1', emoji: '📗', examMin: 40, active: 'border-emerald-700 bg-emerald-500 text-white' },
  { id: 'hk2', label: 'Học kỳ 2', short: 'HK 2', emoji: '📘', examMin: 40, active: 'border-sky-700 bg-sky-500 text-white' },
  { id: 'vao6', label: 'ĐGNL vào 6', short: 'Vào 6', emoji: '🎓', examMin: 45, active: 'border-violet-700 bg-violet-500 text-white' },
];

const TRACK_KEY = 'toan5-ha-ngan:math-track';

export function loadMathTrack(): MathTrack {
  try {
    const v = localStorage.getItem(TRACK_KEY);
    return v === 'hk1' || v === 'hk2' || v === 'vao6' ? v : 'hk2';
  } catch {
    return 'hk2';
  }
}

export function saveMathTrack(t: MathTrack) {
  try {
    localStorage.setItem(TRACK_KEY, t);
  } catch {
    /* trình duyệt chặn lưu – bỏ qua */
  }
}
