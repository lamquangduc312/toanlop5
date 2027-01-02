import type { MapLayer } from './ls/map';
import type { PcScreenId } from './th/screens';

export type TopicId =
  | 'doc-viet-stp'
  | 'so-sanh-stp'
  | 'lam-tron'
  | 'phan-so-tp'
  | 'phep-tinh-ps'
  | 'doi-don-vi'
  | 'dien-tich'
  | 'tinh-toan'
  | 'loi-van'
  // Các dạng toán có lời văn (chủ đề con của 'loi-van')
  | 'tong-hieu'
  | 'trung-binh-cong'
  | 'tong-ti'
  | 'rut-ve-don-vi'
  | 'dien-tich-nang-suat'
  | 'mua-ban-con-lai'
  | 'tang-giam-kich-thuoc'
  // Hình học (chủ đề con của 'hinh-hoc')
  | 'hinh-hoc'
  | 'tam-giac'
  | 'ti-so-dien-tich'
  | 'hinh-thang'
  | 'hinh-tron'
  | 'hinh-ghep'
  | 'hinh-khoi'
  // ===== Toán Học kỳ 2 =====
  | 'ti-so-phan-tram'
  | 'don-vi-thoi-gian'
  | 'chuyen-dong-deu'
  | 'thong-ke-xac-suat'
  | 'hinh-khoi-hk2'
  // ===== Toán ĐGNL vào lớp 6 =====
  | 'v6-so-hoc'
  | 'v6-hinh-hoc'
  | 'v6-loi-van'
  | 'v6-logic'
  // ===== Tiếng Việt =====
  | 'tv-doc-hieu'
  | 'tv-diep-tu'
  | 'tv-gach-ngang'
  | 'tv-dong-nghia'
  | 'tv-tu-loai'
  | 'tv-da-nghia'
  | 'tv-doan-van'
  | 'tv-cau-ghep'
  | 'tv-lien-ket'
  | 'tv-viet-hoa'
  // ===== Khoa học =====
  | 'kh-chat'
  | 'kh-nang-luong'
  | 'kh-sinh-san'
  // ===== Công nghệ =====
  | 'cn-doi-song'
  | 'cn-sang-che'
  | 'cn-thiet-ke'
  | 'cn-dien-thoai'
  // ===== Lịch sử và Địa lí =====
  | 'ls-dat-nuoc'
  | 'ls-quoc-gia'
  | 'ls-dung-nuoc'
  | 'ls-ban-do'
  // ===== Tin học =====
  | 'th-may-tinh'
  | 'th-tim-kiem'
  | 'th-thu-muc'
  | 'th-ban-quyen'
  | 'th-soan-thao'
  // ===== Tiếng Anh =====
  | 'ta-tu-vung'
  | 'ta-phat-am'
  | 'ta-mau-cau'
  | 'ta-dong-tu'
  | 'ta-trong-am'
  | 'ta-sap-xep'
  | 'ta-sua-loi'
  | 'ta-doc-hieu'
  | 'ta-nghe'
  | 'ta-noi';

/** Môn học: mỗi chủ đề thuộc một môn (không ghi = Toán) */
export type Subject = 'toan' | 'tv' | 'kh' | 'cn' | 'ls' | 'th' | 'ta';

/** Chặng học của môn Toán: Học kỳ 1 (mặc định nếu không ghi), Học kỳ 2, ĐGNL vào lớp 6 */
export type MathTrack = 'hk1' | 'hk2' | 'vao6';

export interface Topic {
  id: TopicId;
  name: string;
  description: string;
  /** Mẹo giải rút ra từ phần "Hướng dẫn giải" của các đề */
  tips: string[];
  emoji: string;
  /** Lớp Tailwind cho nền + chữ của nhãn */
  accent: string;
  /** Lớp Tailwind cho thanh tiến độ */
  bar: string;
  /** Nền nhạt của thẻ chủ đề */
  soft: string;
  border: string;
  text: string;
  /** Màu nút bấm "lún" (dùng cùng lớp .btn) */
  btn: string;
  /** Chủ đề cha: luyện chủ đề cha sẽ trộn câu của mọi chủ đề con */
  parent?: TopicId;
  /** Môn học (không ghi = Toán) */
  subject?: Subject;
  /** Chặng học môn Toán (không ghi = 'hk1') */
  track?: MathTrack;
  /** Không có trong phạm vi kiểm tra cuối kì I của Sở (vẫn luyện được, xếp cuối gợi ý, không vào đề mô phỏng) */
  outOfScope?: boolean;
}

interface BaseQuestion {
  id: string;
  topicId: TopicId;
  prompt: string;
  /** Hướng dẫn giải hiển thị sau khi chấm */
  explanation: string;
  /** Nguồn đề gốc */
  source: string;
  /** Điểm của câu; mặc định: trắc nghiệm 0,5 – điền số 1 – lời văn 2 */
  points?: number;
  /** Mã hình vẽ trong FIGURES (src/figures.ts) – hiện dưới đề bài */
  figure?: string;
  /**
   * Nhãn lỗi gắn tay cho câu trả lời sai: khoá là chỉ số phương án (trắc nghiệm, "0".."3")
   * hoặc giá trị bé nhập (điền số). Ngoài nhãn tay, lỗi còn được nhận dạng tự động (src/lib/mistakes.ts).
   */
  mistakes?: Record<string, MistakeId>;
  /** Mã bài đọc (PASSAGES) – hiện trong khung thu gọn được phía trên đề bài */
  passage?: string;
  /** Câu/cụm manh mối trong bài đọc – tự động tô sáng sau khi bé kiểm tra đáp án */
  clue?: string;
  /** Câu nghe (Tiếng Anh): đoạn tiếng Anh máy đọc khi bé bấm 🔊 – không hiện chữ tới khi chấm */
  audio?: string;
}

/** Các loại lỗi hay gặp */
export type MistakeId =
  | 'chia-2'
  | 'ban-kinh'
  | 'dau-phay'
  | 'mot-chu-so'
  | 'chieu-cao'
  | 'ti-so'
  | 'cong-thuc'
  | 'rut-gon'
  | 'ta-chia-dong-tu'
  | 'ta-chinh-ta'
  | 'ta-gioi-tu-tu-loai'
  | 'ta-trong-am';

export interface MCQuestion extends BaseQuestion {
  type: 'mc';
  options: string[];
  /** Chỉ số (0-based) của phương án đúng */
  answer: number;
  /** Câu bản đồ (Lịch sử và Địa lí): phương án = tên vùng, bé bấm vào vùng trên bản đồ */
  map?: MapLayer;
  /** Câu màn hình máy tính (Tin học): phương án = tên nút, bé bấm vào nút trên màn hình giả */
  screen?: PcScreenId;
}

export interface InputQuestion extends BaseQuestion {
  type: 'input';
  /** Các đáp án được chấp nhận (so sánh theo giá trị số nếu là số) */
  answers: string[];
  unit?: string;
}

/** Sắp xếp thứ tự – `items` là THỨ TỰ ĐÚNG, web tự xáo trộn khi hiển thị */
export interface OrderQuestion extends BaseQuestion {
  type: 'order';
  items: string[];
}

/** Nối cột – mỗi cặp [vế trái, vế phải đúng]; cột phải được xáo trộn khi hiển thị */
export interface MatchQuestion extends BaseQuestion {
  type: 'match';
  pairs: [string, string][];
}

/** Tự luận (viết câu trả lời, đoạn văn): bé tự đối chiếu đáp án mẫu. Chỉ dùng khi luyện, không đưa vào đề có giờ. */
export interface SelfQuestion extends BaseQuestion {
  type: 'self';
  sampleAnswer: string;
}

export type Question = MCQuestion | InputQuestion | OrderQuestion | MatchQuestion | SelfQuestion;

export interface Exam {
  id: string;
  title: string;
  source: string;
  durationMin: number;
  questionIds: string[];
  /** Môn học (không ghi = Toán) */
  subject?: Subject;
  /** Chặng học môn Toán (không ghi = 'hk1') */
  track?: MathTrack;
}

export type QuizMode = 'topic' | 'exam' | 'review';

export interface QuizSession {
  mode: QuizMode;
  refId: string;
  title: string;
  questions: Question[];
  /** null = không giới hạn thời gian */
  timeLimitSec: number | null;
}

export interface QuestionResult {
  questionId: string;
  topicId: TopicId;
  userAnswer: string;
  correct: boolean;
  points: number;
  earned: number;
}

export interface TopicScore {
  correct: number;
  total: number;
}

export interface Attempt {
  id?: string;
  /** uid Google của phụ huynh (không có = bài làm lúc chưa đăng nhập) */
  ownerUid?: string;
  /** Mã hồ sơ bé */
  studentId: string;
  studentName: string;
  mode: QuizMode;
  refId: string;
  title: string;
  score10: number;
  earned: number;
  maxPoints: number;
  correctCount: number;
  total: number;
  durationSec: number;
  timeLimitSec: number | null;
  timedOut: boolean;
  perTopic: Partial<Record<TopicId, TopicScore>>;
  wrongQuestionIds: string[];
  results: QuestionResult[];
  createdAt: number;
}

/** few = đã làm nhưng chưa đủ số câu tối thiểu để đánh giá */
export type TopicLevel = 'none' | 'few' | 'weak' | 'ok' | 'good';

export interface TopicStat {
  topicId: TopicId;
  attemptCount: number;
  correct: number;
  total: number;
  accuracy: number | null;
  level: TopicLevel;
}

export interface Stats {
  totalAttempts: number;
  examAttempts: number;
  practiceAttempts: number;
  avgExamScore: number | null;
  bestExamScore: number | null;
  topicStats: TopicStat[];
  weakTopics: TopicStat[];
  /** Câu mà lần làm gần nhất còn sai */
  needReviewIds: string[];
  /** Lỗi hay mắc (trong các câu sai gần đây), nhiều nhất trước */
  mistakes: { id: MistakeId; count: number; questionIds: string[] }[];
  /** Số câu sai gần đây được xét / chưa phân loại được lỗi */
  recentWrong: number;
  unclassifiedWrong: number;
  /** Theo mã đề: điểm cao nhất, điểm lần gần nhất, số lần làm */
  examSummary: Record<string, ScoreSummary>;
  /** Theo mã chủ đề: điểm các lượt luyện chủ đề (cả lượt, không tính lượt chỉ làm câu sai) */
  topicRounds: Record<string, ScoreSummary>;
}

/** Điểm thang 10 qua các lần làm lại cả bài: cao nhất, thấp nhất, lần gần nhất, số lần */
export interface ScoreSummary {
  best: number;
  worst: number;
  last: number;
  count: number;
}

export type SaveState =
  | { status: 'idle' }
  | { status: 'saving' }
  | { status: 'saved'; where: 'firebase' | 'local' | 'guest'; note?: string };
