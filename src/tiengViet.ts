/**
 * Môn Tiếng Việt lớp 5 – Học kỳ 1 (bộ Kết nối tri thức).
 * Nguồn: 17 đề luyện cuối HK I – TH Đại Kim (ảnh chụp trong thư mục Tieng_Viet) và
 * tài liệu "Buổi 22 – Ôn tập HK I (Đoạn văn)".
 *
 * Ghi chú:
 *  - Đề gốc không có đáp án: mọi đáp án do người soạn tự giải; câu tự luận có đáp án mẫu để bé tự đối chiếu.
 *  - Câu tự luận (`self`) chỉ dùng khi luyện chủ đề; trong đề có giờ được thay bằng câu trắc nghiệm tương đương.
 *  - Lỗi in trong đề gốc đã được sửa (ghi "Đã sửa đề" trong hướng dẫn giải).
 */
import type { Exam, Question, Topic, TopicId } from './types';
import { DE_1_5 } from './tv/de01-05';
import { DE_6_9 } from './tv/de06-09';
import { DE_10_13 } from './tv/de10-13';
import { DE_14_17 } from './tv/de14-17';
import { VIET } from './tv/viet';
import { TV_HK2 } from './tv/hk2';
import { WRITING_QUESTIONS } from './tv/doanVan';
import type { Passage, TvSet } from './tv/bank';
import { TA_PASSAGES } from './tiengAnh';

export const TV_EXAM_MIN = 30;

/** Màu chủ đề – viết đủ tên lớp để Tailwind sinh CSS (không ghép chuỗi động) */
const COLORS = {
  sky: { accent: 'bg-sky-100 text-sky-700', bar: 'bg-sky-500', soft: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-600', btn: 'bg-sky-500 border-sky-700 text-white hover:bg-sky-400' },
  violet: { accent: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500', soft: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-600', btn: 'bg-violet-500 border-violet-700 text-white hover:bg-violet-400' },
  emerald: { accent: 'bg-emerald-100 text-emerald-700', bar: 'bg-emerald-500', soft: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-600', btn: 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-400' },
  amber: { accent: 'bg-amber-100 text-amber-700', bar: 'bg-amber-500', soft: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-600', btn: 'bg-amber-500 border-amber-700 text-amber-950 hover:bg-amber-400' },
  rose: { accent: 'bg-rose-100 text-rose-700', bar: 'bg-rose-500', soft: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', btn: 'bg-rose-500 border-rose-700 text-white hover:bg-rose-400' },
  indigo: { accent: 'bg-indigo-100 text-indigo-700', bar: 'bg-indigo-500', soft: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', btn: 'bg-indigo-500 border-indigo-700 text-white hover:bg-indigo-400' },
  orange: { accent: 'bg-orange-100 text-orange-700', bar: 'bg-orange-500', soft: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600', btn: 'bg-orange-500 border-orange-700 text-white hover:bg-orange-400' },
};

export const TV_TOPICS: Topic[] = [
  {
    id: 'tv-doc-hieu',
    subject: 'tv',
    name: 'Đọc hiểu văn bản',
    description: 'Đọc câu chuyện, tìm chi tiết, hiểu ý nghĩa và rút ra bài học.',
    tips: [
      'Đọc cả bài 2 lần: lần 1 để biết câu chuyện kể gì, lần 2 để tìm chi tiết trả lời câu hỏi.',
      'Câu hỏi "chi tiết nào…", "vì sao…" → tìm lại đúng đoạn văn trong bài, đừng đoán theo ý mình.',
      'Câu Đúng/Sai: so từng chữ với bài đọc – chỉ cần sai một chi tiết (tên người, con số) là SAI.',
      'Bài học / ý nghĩa: trả lời bằng câu đầy đủ "Câu chuyện khuyên em…", "Em học được…".',
    ],
    emoji: '📖',
    ...COLORS.sky,
  },
  {
    id: 'tv-dong-nghia',
    subject: 'tv',
    name: 'Từ đồng nghĩa',
    description: 'Tìm từ đồng nghĩa, thay từ in đậm bằng từ đồng nghĩa hay hơn, chọn từ đúng ngữ cảnh.',
    tips: [
      'Từ đồng nghĩa: nghĩa giống hoặc gần giống nhau (siêng năng – chăm chỉ, to – lớn).',
      'Thay từ: chọn từ vừa đúng nghĩa vừa gợi tả hơn, ví dụ "xanh" → "xanh mướt", "xanh biếc"; "chạy" → "lon ton".',
      'Đọc lại cả câu sau khi thay – từ phải hợp với sự vật: trời "xanh ngắt", lá "xanh mướt", nước "xanh biếc".',
    ],
    emoji: '🔤',
    ...COLORS.violet,
  },
  {
    id: 'tv-da-nghia',
    subject: 'tv',
    name: 'Từ đa nghĩa',
    description: 'Phân biệt nghĩa gốc và nghĩa chuyển của từ nhiều nghĩa (đầu, mặt, chân, chín, gốc, thổi…).',
    tips: [
      'Nghĩa gốc: nghĩa đầu tiên, thường chỉ bộ phận cơ thể người/vật hoặc hoạt động thật (đầu người, chân bàn… thì "chân" người là gốc).',
      'Nghĩa chuyển: nghĩa được suy ra từ nghĩa gốc (đầu ngõ, chân trời, chân cầu thang, suy nghĩ "chín").',
      'Mẹo: hỏi "nghĩa này có phải là nghĩa ai cũng nghĩ tới đầu tiên không?" – có là gốc, không là chuyển.',
    ],
    emoji: '🌿',
    ...COLORS.emerald,
  },
  {
    id: 'tv-tu-loai',
    subject: 'tv',
    name: 'Từ loại & đại từ',
    description: 'Tìm danh từ, động từ, tính từ, đại từ trong câu; dùng đại từ để tránh lặp từ.',
    tips: [
      'Danh từ: chỉ người, vật, hiện tượng, khái niệm (bác sĩ, dòng sông, mưa). Động từ: chỉ hoạt động, trạng thái (chạy, đi học, muốn).',
      'Tính từ: chỉ đặc điểm, tính chất (xinh xắn, xấu xí, tối tăm, bé nhỏ).',
      'Đại từ xưng hô: tôi, ta, chúng tôi, mình, nó, chúng nó, họ… Đại từ thay thế: đó, đây, vậy, thế.',
      'Đại từ dùng để xưng hô hoặc thay cho danh từ, động từ, tính từ đã nói trước – giúp câu không lặp từ.',
    ],
    emoji: '🏷️',
    ...COLORS.amber,
  },
  {
    id: 'tv-gach-ngang',
    subject: 'tv',
    name: 'Dấu gạch ngang',
    description: 'Tác dụng của dấu gạch ngang; đặt câu có dấu gạch ngang.',
    tips: [
      'Đầu dòng, trước lời nói của nhân vật → đánh dấu LỜI NÓI TRỰC TIẾP (đối thoại).',
      'Giữa câu, cặp gạch ngang kẹp một cụm giải thích (Hồ Gươm – viên ngọc xanh giữa lòng Hà Nội – …) → BỘ PHẬN CHÚ THÍCH, GIẢI THÍCH.',
      'Đầu dòng, trước từng ý được kể ra → đánh dấu CÁC Ý LIỆT KÊ.',
      'Nối các tên riêng trong một liên danh / đoạn đường: Hà Nội – Hải Phòng, song ngữ Việt – Anh → NỐI CÁC TỪ TRONG LIÊN DANH.',
    ],
    emoji: '➖',
    ...COLORS.rose,
  },
  {
    id: 'tv-diep-tu',
    subject: 'tv',
    name: 'Điệp từ, điệp ngữ',
    description: 'Tìm từ ngữ được lặp lại, nêu tác dụng; viết câu có dùng điệp từ, điệp ngữ.',
    tips: [
      'Điệp từ, điệp ngữ: cố ý LẶP LẠI một từ hoặc cụm từ (Đồng quê… Đồng quê…; Thoắt cái… Thoắt cái…).',
      'Tác dụng: NHẤN MẠNH ý muốn nói, làm câu văn/thơ có nhịp điệu, gây ấn tượng và bộc lộ cảm xúc của người viết.',
      'Trả lời tác dụng theo mẫu: "Điệp từ … nhấn mạnh …, thể hiện tình cảm … của tác giả."',
      'Viết câu có điệp ngữ: lặp lại từ chỉ cảm xúc ở đầu mỗi vế: "Em yêu…, em yêu…, em yêu…".',
    ],
    emoji: '🔁',
    ...COLORS.indigo,
  },
  {
    id: 'tv-doan-van',
    subject: 'tv',
    name: 'Viết đoạn văn',
    description: 'Đoạn văn nêu tình cảm, cảm xúc; giới thiệu nhân vật; bài văn tả người; nêu ý kiến tán thành & phản đối (HK2).',
    tips: [
      'Bố cục 3 phần: Mở đoạn/bài (giới thiệu) – Thân (nội dung, đặc điểm, lí do + dẫn chứng) – Kết (khẳng định, cảm xúc).',
      'HK2 – Tả người: giới thiệu → ngoại hình tiêu biểu → tính tình, hoạt động, kỉ niệm → tình cảm.',
      'HK2 – Nêu ý kiến tán thành / phản đối: nêu rõ ý kiến → 2–3 lí do kèm dẫn chứng thực tế → khẳng định, đề xuất.',
      'Mỗi phẩm chất hoặc lí do nêu ra phải có HÀNH ĐỘNG / DẪN CHỨNG cụ thể.',
    ],
    emoji: '✍️',
    ...COLORS.orange,
  },
  {
    id: 'tv-cau-ghep',
    subject: 'tv',
    name: 'HK2: Câu đơn & Câu ghép',
    description: 'Phân biệt câu đơn và câu ghép; cách nối các vế câu ghép bằng dấu câu, kết từ, cặp từ hô ứng.',
    tips: [
      'Câu ghép có từ 2 vế câu trở lên, mỗi vế có đủ chủ ngữ và vị ngữ (không bao chứa nhau).',
      'Nối trực tiếp: dùng dấu phẩy, dấu chấm phẩy hoặc dấu hai chấm (không có từ nối).',
      'Nối bằng kết từ: và, nhưng, hoặc, vì…nên, nếu…thì, tuy…nhưng, không những…mà…',
      'Nối bằng cặp từ hô ứng: vừa…đã, chưa…đã, càng…càng, bao nhiêu…bấy nhiêu.',
    ],
    emoji: '🔗',
    ...COLORS.sky,
  },
  {
    id: 'tv-lien-ket',
    subject: 'tv',
    name: 'HK2: Liên kết câu trong đoạn văn',
    description: 'Nhận diện và vận dụng 3 cách liên kết câu: lặp từ ngữ, dùng từ ngữ thay thế, dùng từ ngữ nối.',
    tips: [
      'Lặp từ ngữ: lặp lại từ ngữ đã dùng ở câu trước (vd Đền Thượng… Trước đền…).',
      'Thay thế từ ngữ: dùng đại từ (đây, đó, ông, bà, Người…) hoặc từ đồng nghĩa để vừa liên kết vừa tránh lặp.',
      'Dùng từ ngữ nối: Nhưng, Tuy nhiên, Vì vậy, Do đó, Hơn nữa, Ngoài ra… đứng đầu câu sau.',
    ],
    emoji: '🧵',
    ...COLORS.emerald,
  },
  {
    id: 'tv-viet-hoa',
    subject: 'tv',
    name: 'HK2: Viết hoa đặc biệt & Tên nước ngoài',
    description: 'Viết hoa danh từ chung tỏ lòng tôn trọng; viết đúng chính tả tên người, tên địa lí nước ngoài.',
    tips: [
      'Viết hoa danh từ chung để tỏ lòng tôn trọng đặc biệt: Bác, Người, Tổ quốc, Anh hùng…',
      'Tên riêng nước ngoài phiên âm trực tiếp: viết hoa chữ cái đầu MỖI BỘ PHẬN, các tiếng trong cùng bộ phận nối bằng gạch nối (Xa-xa-ki Xa-đa-cô, Hi-rô-si-ma).',
      'Tên nước ngoài phiên âm theo âm Hán – Việt: viết hoa đầu mỗi tiếng, KHÔNG dùng gạch nối (Nhật Bản, Ấn Độ, Hoa Kì).',
    ],
    emoji: '🌐',
    ...COLORS.violet,
  },
];

export const TV_LEARNING_PATH: { id: string; title: string; emoji: string; description: string; topics: TopicId[]; subject: 'tv' }[] = [
  {
    id: 'tv-hk2',
    subject: 'tv',
    title: 'Học kì II – Luyện từ và câu trọng tâm',
    emoji: '🌱',
    description: 'SGK Tiếng Việt 5 Tập 2 (KNTT): Câu ghép, Liên kết câu trong đoạn văn, Viết hoa đặc biệt & Tên nước ngoài.',
    topics: ['tv-cau-ghep', 'tv-lien-ket', 'tv-viet-hoa'],
  },
  {
    id: 'tv-doc',
    subject: 'tv',
    title: 'Đọc hiểu',
    emoji: '📖',
    description: 'Đọc câu chuyện trong 17 đề Đại Kim, trả lời câu hỏi về chi tiết, ý nghĩa, bài học.',
    topics: ['tv-doc-hieu'],
  },
  {
    id: 'tv-ltvc',
    subject: 'tv',
    title: 'Luyện từ và câu',
    emoji: '🔤',
    description: 'Từ đồng nghĩa, từ đa nghĩa, từ loại – đại từ, dấu gạch ngang, điệp từ điệp ngữ.',
    topics: ['tv-dong-nghia', 'tv-da-nghia', 'tv-tu-loai', 'tv-gach-ngang', 'tv-diep-tu'],
  },
  {
    id: 'tv-viet',
    subject: 'tv',
    title: 'Viết',
    emoji: '✍️',
    description: 'Dàn ý và bài mẫu: đoạn văn nêu cảm xúc về câu chuyện, đoạn văn giới thiệu nhân vật.',
    topics: ['tv-doan-van'],
  },
];

// ---------- Dữ liệu từng nhóm đề (src/tv/*.ts) ----------
const SETS: TvSet[] = [TV_HK2, DE_1_5, DE_6_9, DE_10_13, DE_14_17, VIET, { passages: {}, questions: WRITING_QUESTIONS, exams: [] }];

export type { Passage };

/** Bài đọc, theo mã */
export const PASSAGES: Record<string, Passage> = Object.assign({}, ...SETS.map((s) => s.passages), TA_PASSAGES);

export const TV_QUESTIONS: Question[] = SETS.flatMap((s) => s.questions);

const exam = ([id, title, questionIds]: [string, string, string[]]): Exam => ({
  id,
  title,
  source: id.startsWith('tv-hk2-') ? 'HK2 · SGK Tiếng Việt 5 Tập 2 (KNTT)' : 'Đề luyện cuối kì I Tiếng Việt – TH Đại Kim',
  durationMin: TV_EXAM_MIN,
  questionIds,
  subject: 'tv',
});

export const TV_EXAMS: Exam[] = SETS.flatMap((s) => s.exams.map(exam));
