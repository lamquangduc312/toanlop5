/**
 * Thẻ học thuộc – Đề cương ôn tập cuối học kì I môn Khoa học lớp 5A7 (+ Công nghệ: src/cn/deCuong.ts)
 * Khoa học (ảnh chụp trong thư mục Khoa_hoc).
 *
 * Mỗi thẻ = một câu trong đề cương: câu hỏi + các ý trả lời (mỗi dòng một ý).
 * Từ khoá đặt trong [ngoặc vuông]; nhiều cách viết được chấp nhận thì ngăn bằng | (chỉ cách đầu hiện ra), vd [nhụy|nhuỵ].
 *
 * Từ mỗi thẻ web tự sinh:
 *  - câu ĐIỀN TỪ KHOÁ: mỗi từ khoá một câu, mã `dc-<thẻ>-k<n>` (n đếm theo thứ tự từ khoá trong thẻ);
 *  - câu TỰ NHỚ (tự chấm): mã `dc-<thẻ>-f`.
 * KHÔNG đổi `id` thẻ và KHÔNG chèn từ khoá mới vào giữa thẻ đã có (lệch mã câu → lệch thống kê) – muốn thêm thì thêm ở CUỐI thẻ.
 */
import type { InputQuestion, Question, SelfQuestion, Subject, TopicId } from '../types';
import { CN_CARDS, CN_DE_CUONG_SOURCE } from '../cn/deCuong';
import { LS_CARDS, LS_DE_CUONG_SOURCE } from '../ls/deCuong';
import { TH_CARDS, TH_DE_CUONG_SOURCE } from '../th/deCuong';
import { TA_CARDS, TA_DE_CUONG_SOURCE } from '../ta/deCuong';
import type { PcScreenId } from '../th/screens';

export interface MemoCard {
  id: string;
  topicId: TopicId;
  /** Số câu trong đề cương, vd "Câu 1" */
  label: string;
  q: string;
  lines: string[];
  /** Mẹo nhớ ngắn (chip) */
  tip?: string;
  /** Câu cô giáo tô màu trong đề cương – nhãn ⭐ Cô dặn, xếp lên đầu chủ đề */
  focus?: boolean;
  /** Hình minh hoạ: màn hình máy tính giả (Tin học), `marks` = các nút cần nhớ theo thứ tự bấm */
  screen?: { id: PcScreenId; marks?: string[] };
  /** Hình minh hoạ: dãy biểu tượng [emoji, chữ ngắn] */
  icons?: [string, string][];
  /** Tiếng Anh: nút 🔊 cạnh mỗi dòng đọc từ khoá (`keys`) hoặc cả dòng (`lines`) */
  say?: 'keys' | 'lines';
  /** Tiếng Anh: nút 🔊 đọc câu hỏi của thẻ */
  sayQ?: boolean;
}

export const DE_CUONG_SOURCE = 'Đề cương ôn tập CK1 Khoa học – Lớp 5A7';
const CHU_DE: Partial<Record<TopicId, number>> = { 'kh-chat': 1, 'kh-nang-luong': 2, 'kh-sinh-san': 3 };
/** Môn của thẻ: chủ đề cn-… là Công nghệ, ls-… là Lịch sử và Địa lí, còn lại Khoa học */
export const cardSubject = (c: MemoCard): Subject =>
  c.topicId.startsWith('cn-') ? 'cn' : c.topicId.startsWith('ls-') ? 'ls' : c.topicId.startsWith('th-') ? 'th' : c.topicId.startsWith('ta-') ? 'ta' : 'kh';
const cardSource = (c: MemoCard) => {
  const s = cardSubject(c);
  if (s === 'th') return `${TH_DE_CUONG_SOURCE} – ${c.label.toLowerCase()}`;
  if (s === 'ta') return `${TA_DE_CUONG_SOURCE} – ${c.label}`;
  if (s === 'cn') return `${CN_DE_CUONG_SOURCE} – ${c.label.toLowerCase()}`;
  // Thẻ Lịch sử và Địa lí: mã ls<chủ đề>-<câu>
  if (s === 'ls') return `${LS_DE_CUONG_SOURCE} – chủ đề ${c.id.slice(2, c.id.indexOf('-'))} ${c.label.toLowerCase()}`;
  return `${DE_CUONG_SOURCE} – Chủ đề ${CHU_DE[c.topicId]} ${c.label.toLowerCase()}`;
};

const KH_CARDS: MemoCard[] = [
  // ===== Chủ đề 1: Chất =====
  {
    id: 'chat-1',
    topicId: 'kh-chat',
    label: 'Câu 1',
    q: 'Đất gồm những thành phần chính nào?',
    lines: ['Thành phần chính của đất gồm: [chất khoáng], [mùn], [nước], [không khí].'],
    tip: 'Khoáng – Mùn – Nước – Khí',
  },
  {
    id: 'chat-2',
    topicId: 'kh-chat',
    label: 'Câu 2',
    q: 'Những việc làm nào góp phần bảo vệ môi trường đất, phòng chống ô nhiễm đất?',
    lines: [
      '✅ [Thu gom] và xử lí rác thải, nước thải trước khi đưa ra môi trường.',
      '✅ Hạn chế sử dụng đồ [nhựa] và túi ni-lông khó phân huỷ.',
      '✅ [Trồng cây] gây rừng; phủ xanh đất trống, đồi trọc.',
      '❌ Không lạm dụng [phân bón] hoá học, thuốc trừ sâu.',
      '❌ Không chôn lấp rác thải nhựa và [pin] đã qua sử dụng xuống đất.',
    ],
    tip: 'Thu gom – Bớt nhựa – Trồng cây',
  },
  {
    id: 'chat-3',
    topicId: 'kh-chat',
    label: 'Câu 3',
    q: 'Hỗn hợp là gì?',
    lines: [
      'Hỗn hợp được tạo thành từ [hai hay nhiều|hai hoặc nhiều|2 hay nhiều|2 hoặc nhiều] chất trộn vào với nhau.',
      'Trong hỗn hợp, mỗi chất vẫn [giữ nguyên] tính chất của nó.',
    ],
    tip: 'Trộn – mỗi chất giữ nguyên tính chất',
  },
  {
    id: 'chat-4',
    topicId: 'kh-chat',
    label: 'Câu 4',
    q: 'Dung dịch là gì? Hỗn hợp cát và nước có phải là dung dịch không? Tách muối ra khỏi nước muối bằng cách nào?',
    lines: [
      'Dung dịch là hỗn hợp của chất lỏng với chất rắn bị [hoà tan|hòa tan] và phân bố [đều].',
      'Cát và nước KHÔNG phải dung dịch vì cát không tan, [lắng] xuống đáy cốc.',
      'Tách muối ra khỏi dung dịch nước muối: dùng phương pháp làm [bay hơi].',
    ],
    tip: 'Dung dịch = tan hết + đều',
  },
  {
    id: 'chat-5',
    topicId: 'kh-chat',
    label: 'Câu 5',
    q: 'Thế nào là biến đổi hoá học? Trường hợp nào có biến đổi hoá học: hoà tan đường, đinh sắt bị gỉ, uốn cong dây đồng, nước đá tan?',
    lines: [
      'Biến đổi hoá học là sự biến đổi tạo ra [chất mới].',
      'Đinh sắt để lâu ngoài không khí ẩm bị [gỉ] sét → có biến đổi hoá học.',
      'Hoà tan đường, uốn cong dây đồng, nước đá tan: KHÔNG tạo chất mới.',
    ],
    tip: 'Có chất mới = hoá học',
  },
  {
    id: 'chat-6',
    topicId: 'kh-chat',
    label: 'Câu 6',
    q: 'Ở các vùng ven biển, người dân làm cách nào để tách được muối ăn từ nước biển?',
    lines: [
      'Dùng phương pháp làm [bay hơi].',
      'Dẫn nước biển vào các [ruộng muối] bằng phẳng.',
      'Phơi dưới ánh [nắng] mặt trời và [gió] để nước bay hơi hết.',
      'Phần chất rắn [kết tinh] còn lại trên ruộng chính là muối ăn.',
    ],
    tip: 'Dẫn – Phơi – Kết tinh',
  },
  {
    id: 'chat-7',
    topicId: 'kh-chat',
    label: 'Câu 7',
    q: 'Nêu 3 ví dụ về sự biến đổi trạng thái của chất, chỉ rõ chất chuyển từ trạng thái nào sang trạng thái nào.',
    lines: [
      'Cho nước vào khay để trong ngăn đá tủ lạnh: lỏng → [rắn] (nước đá).',
      'Đun nước sôi trên bếp: lỏng → [khí] (hơi nước).',
      'Thắp nến: sáp nến gần ngọn lửa nóng chảy, rắn → [lỏng].',
      'Khí ga được nén ở áp suất cao: khí → lỏng.',
    ],
    tip: 'Ngăn đá · Ấm nước · Ngọn nến',
  },

  // ===== Chủ đề 2: Năng lượng =====
  {
    id: 'nl-1',
    topicId: 'kh-nang-luong',
    label: 'Câu 1',
    q: 'Khi phát hiện có mùi khí ga rò rỉ trong bếp, em cần làm ngay việc gì?',
    lines: [
      '[Khoá van|Khóa van] bình ga.',
      'Mở hết các [cửa] cho thoáng khí.',
      'Báo ngay cho [người lớn].',
      'KHÔNG bật lửa, KHÔNG bật quạt, bật đèn – tia lửa có thể gây cháy nổ.',
    ],
    tip: 'Khoá van – Mở cửa – Báo người lớn',
  },
  {
    id: 'nl-2',
    topicId: 'kh-nang-luong',
    label: 'Câu 2',
    q: 'Mỗi hoạt động dưới đây dùng nguồn năng lượng nào?',
    lines: [
      'Ô tô đồ chơi chạy → [pin].',
      'Nước được đun nóng lên → [than].',
      'Xe máy chạy → [xăng].',
      'Tivi phát hình ảnh, âm thanh → [điện].',
    ],
  },
  {
    id: 'nl-3',
    topicId: 'kh-nang-luong',
    label: 'Câu 3',
    q: 'Nguồn năng lượng nào khi sử dụng gây ô nhiễm môi trường?',
    lines: ['Năng lượng từ [than đá], [xăng dầu], [khí đốt] (chất đốt).', 'Mặt trời, gió, nước chảy là năng lượng sạch.'],
    tip: 'Đốt cháy → khói bụi → ô nhiễm',
  },
  {
    id: 'nl-4',
    topicId: 'kh-nang-luong',
    label: 'Câu 4',
    q: 'Việc nào NÊN làm (N), việc nào KHÔNG nên làm (K) để sử dụng điện an toàn và tiết kiệm?',
    lines: [
      'K – Phơi quần áo ướt lên [dây dẫn điện].',
      'N – Báo ngay cho người lớn hoặc thợ điện khi thấy dây điện bị đứt, hở vỏ bọc cách điện.',
      'K – Đứng trú mưa dưới [trạm biến áp] hoặc dưới đường dây điện cao thế.',
      'N – [Tắt] các thiết bị điện khi ra khỏi phòng hoặc khi không sử dụng.',
      'K – Chạm [tay ướt] vào ổ cắm điện hoặc công tắc điện.',
    ],
    tip: 'Nước + điện = nguy hiểm',
  },
  {
    id: 'nl-5',
    topicId: 'kh-nang-luong',
    label: 'Câu 5',
    q: 'Để giảm ô nhiễm và tiết kiệm tài nguyên, con người có thể dùng những nguồn năng lượng sạch nào thay thế dần chất đốt (than đá, xăng dầu, khí đốt)?',
    lines: ['Năng lượng [mặt trời].', 'Năng lượng [gió].', 'Năng lượng [nước chảy].'],
    tip: 'Trời – Gió – Nước',
  },
  {
    id: 'nl-6',
    topicId: 'kh-nang-luong',
    label: 'Câu 6',
    q: 'Nêu một số việc nên làm để tránh tai nạn do điện gây ra và tránh lãng phí khi sử dụng điện.',
    lines: [
      '🛡️ Tuyệt đối không dùng dây nối bị [hư hỏng]; không dùng đồ điện bị lỗi.',
      '🛡️ Rút phích cắm điện đúng cách; [ngắt nguồn điện] khi sửa chữa.',
      '🛡️ Không cắm nhiều thiết bị vào cùng một [ổ cắm].',
      '🛡️ Không dùng thiết bị điện ở môi trường [ẩm ướt].',
      '🛡️ Lắp thiết bị bảo vệ điện: [cầu dao tự động], ổ cắm an toàn…',
      '💡 Cài nhiệt độ hợp lí cho máy [điều hoà|điều hòa].',
      '💡 Tắt các thiết bị điện khi không sử dụng.',
      '💡 Dùng bóng đèn [tiết kiệm điện].',
      '💡 Hạn chế số lần mở [tủ lạnh] và thời gian mở tủ.',
    ],
    tip: '🛡️ An toàn: hỏng – nhiều – ướt · 💡 Tiết kiệm: tắt – đèn – tủ lạnh',
  },
  {
    id: 'nl-7',
    topicId: 'kh-nang-luong',
    label: 'Câu 7',
    q: 'Gia đình bạn An có thói quen bật bình nóng lạnh suốt cả ngày. Thói quen này có tác hại gì? Em hãy đề xuất việc làm giúp gia đình An dùng điện an toàn, tiết kiệm hơn.',
    lines: [
      'Tác hại: gây [lãng phí] điện năng, tăng tiền điện hằng tháng.',
      'Làm giảm [tuổi thọ] thiết bị.',
      'Bật liên tục còn có nguy cơ [rò rỉ điện], mất an toàn.',
      'Đề xuất: chỉ bật bình trước khi tắm khoảng [15 – 20|15-20|15 - 20|15–20|15 đến 20] phút và [tắt] đi trước khi sử dụng.',
    ],
    tip: 'Lãng phí – Hỏng máy – Rò điện',
  },

  // ===== Chủ đề 3: Thực vật và động vật =====
  {
    id: 'ss-1',
    topicId: 'kh-sinh-san',
    label: 'Câu 1',
    q: 'Nêu cách phân biệt hoa thụ phấn nhờ côn trùng, hoa thụ phấn nhờ gió. Kể tên một vài loài hoa thụ phấn nhờ gió, thụ phấn nhờ côn trùng.',
    lines: [
      'Nhờ côn trùng: màu sắc [sặc sỡ], có hương [thơm], mật ngọt hấp dẫn côn trùng.',
      'Ví dụ: hoa lan, hoa huệ, hoa hồng, hoa thược dược, hoa hướng dương…',
      'Nhờ gió: không có màu sắc sặc sỡ; cánh hoa, đài hoa thường [nhỏ] hoặc không có.',
      'Ví dụ: các loại cây cỏ, [lúa], ngô…',
    ],
    tip: 'Côn trùng: Sặc sỡ – Thơm – Ngọt · Gió: Nhỏ – Nhạt – Không cánh',
  },
  {
    id: 'ss-2',
    topicId: 'kh-sinh-san',
    label: 'Câu 2',
    q: 'Chọn từ thích hợp (nhụy, sinh sản, trứng, nhị, đực và cái, tinh trùng) điền vào chỗ trống.',
    lines: [
      'Hoa là cơ quan [sinh sản] của thực vật có hoa.',
      'Cơ quan sinh dục đực gọi là [nhị]; cơ quan sinh dục cái gọi là [nhụy|nhuỵ].',
      'Đa số loài vật chia thành hai giống: [đực và cái].',
      'Con đực có cơ quan sinh dục đực tạo ra [tinh trùng]; con cái có cơ quan sinh dục cái tạo ra [trứng].',
    ],
    tip: 'Nhị = đực · Nhụy = cái',
  },
  {
    id: 'ss-3',
    topicId: 'kh-sinh-san',
    label: 'Câu 3',
    q: 'Điền từ ngữ còn thiếu: thụ phấn; cây mọc từ bộ phận của cây mẹ; cách sinh sản của động vật.',
    lines: [
      'Hiện tượng đầu nhụy nhận được những hạt phấn của nhị gọi là sự [thụ phấn].',
      'Một số cây có thể mọc lên từ một bộ phận của cây mẹ như: [thân], [rễ], hoặc [lá].',
      'Những loài động vật khác nhau có cách sinh sản khác nhau: có loài [đẻ trứng], có loài [đẻ con].',
    ],
    tip: 'Thân – Rễ – Lá',
  },
  {
    id: 'ss-4',
    topicId: 'kh-sinh-san',
    label: 'Câu 4',
    q: 'Xếp các con vật vào nhóm đẻ trứng / đẻ con: cá chép, cá heo, cá sấu, chim bồ câu, dơi, chuột, khỉ, bướm.',
    lines: ['Đẻ trứng: cá chép, cá sấu, chim bồ câu, bướm.', 'Đẻ con: cá heo, dơi, chuột, khỉ.'],
    tip: 'Cho con bú → đẻ con (cá heo, dơi cũng vậy!)',
  },
  {
    id: 'ss-5',
    topicId: 'kh-sinh-san',
    label: 'Câu 5',
    q: 'Hai vườn nhãn cùng diện tích, chăm sóc như nhau: một vườn đặt thùng nuôi ong lấy mật, một vườn không nuôi ong. Vườn nào cho năng suất quả và hiệu quả kinh tế cao hơn? Vì sao?',
    lines: [
      'Vườn [có nuôi ong|nuôi ong] cho năng suất quả và hiệu quả kinh tế cao hơn.',
      'Ong hút mật hoa giúp hoa [thụ phấn] nhiều hơn, làm tăng tỉ lệ [đậu quả].',
      'Người nông dân còn thu thêm [mật ong] để tăng thu nhập.',
    ],
    tip: 'Ong → thụ phấn → nhiều quả + mật',
  },
];

/** Thẻ của mọi môn có tab Học thuộc (Khoa học + Công nghệ + Lịch sử và Địa lí + Tin học) */
export const CARDS: MemoCard[] = [...KH_CARDS, ...CN_CARDS, ...LS_CARDS, ...TH_CARDS, ...TA_CARDS];
export const cardsOf = (subject: Subject) => CARDS.filter((c) => cardSubject(c) === subject);

// ---------- Từ khoá & câu sinh tự động ----------

const KEY_RE = /\[([^\]]+)\]/g;

/** Bỏ ngoặc, chỉ giữ cách viết đầu: "[nhụy|nhuỵ]" → "nhụy" */
export const plainLine = (line: string) => line.replace(KEY_RE, (_, k: string) => k.split('|')[0]);

/** Tách dòng thành các đoạn chữ thường / từ khoá (để tô đậm trên giao diện) */
export function lineParts(line: string): { text: string; key: boolean }[] {
  const out: { text: string; key: boolean }[] = [];
  let last = 0;
  for (const m of line.matchAll(KEY_RE)) {
    if (m.index! > last) out.push({ text: line.slice(last, m.index), key: false });
    out.push({ text: m[1].split('|')[0], key: true });
    last = m.index! + m[0].length;
  }
  if (last < line.length) out.push({ text: line.slice(last), key: false });
  return out;
}

export const BLANK = '______';
export const clozeId = (cardId: string, n: number) => `dc-${cardId}-k${n}`;
export const flashId = (cardId: string) => `dc-${cardId}-f`;

/** Câu điền từ khoá của một thẻ: mỗi từ khoá một câu, các từ khoá khác trong dòng vẫn hiện */
function clozeQuestions(card: MemoCard): InputQuestion[] {
  const out: InputQuestion[] = [];
  const answer = card.lines.map((l) => `• ${plainLine(l)}`).join('\n');
  card.lines.forEach((line) => {
    const keys = [...line.matchAll(KEY_RE)];
    keys.forEach((m) => {
      const masked = plainLine(line.slice(0, m.index) + BLANK + line.slice(m.index! + m[0].length));
      out.push({
        id: clozeId(card.id, out.length + 1),
        topicId: card.topicId,
        type: 'input',
        prompt: `${card.q}\n\nĐiền từ còn thiếu:\n${masked}`,
        answers: m[1].split('|'),
        explanation: `${answer}${card.tip ? `\n\n💡 Mẹo nhớ: ${card.tip}` : ''}`,
        source: cardSource(card),
        points: 0.5,
        ...(card.sayQ ? { audio: card.q } : {}),
      });
    });
  });
  return out;
}

function flashQuestion(card: MemoCard): SelfQuestion {
  return {
    id: flashId(card.id),
    topicId: card.topicId,
    type: 'self',
    prompt: `${card.q}\n\n(Nói hoặc viết ra đủ các ý rồi bấm “Xem đáp án mẫu”.)`,
    sampleAnswer: card.lines.map((l) => `• ${plainLine(l)}`).join('\n'),
    explanation: card.tip ? `💡 Mẹo nhớ: ${card.tip}` : 'Đối chiếu từng ý với đáp án mẫu.',
    source: cardSource(card),
    points: 1,
    ...(card.sayQ ? { audio: card.q } : {}),
  };
}

export const CLOZE_IDS: Record<string, string[]> = {};
export const MEMO_QUESTIONS: Question[] = CARDS.flatMap((c) => {
  const cloze = clozeQuestions(c);
  CLOZE_IDS[c.id] = cloze.map((q) => q.id);
  return [...cloze, flashQuestion(c)];
});

/** Câu của thẻ học thuộc – chỉ dùng ở tab Học thuộc (không vào luyện chủ đề, đề ngẫu nhiên) */
export const isMemoQuestion = (id: string) => id.startsWith('dc-');
