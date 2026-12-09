/**
 * Môn Công nghệ lớp 5 – Học kỳ 1.
 * Nguồn: Đề cương ôn tập cuối học kì I môn Công nghệ – Lớp 5A7 (2 ảnh chụp trong thư mục Cong_Nghe), 14 câu, đã có đáp án.
 *
 * Ghi chú:
 *  - Thẻ học thuộc (tab "🧠 Học thuộc") ở src/cn/deCuong.ts – câu sinh tự động mã `dc-cn-…`.
 *  - Câu trả lời dài nhiều ý (vai trò, mặt trái, đức tính) → câu nối "Là … / Không phải" để bé chọn đủ ý mà không phải gõ dài.
 *  - Câu "Theo dạng đề cương" đổi tình huống để bé hiểu, không chỉ thuộc vẹt.
 *  - Đáp án đề cương đã kiểm tra lại, không có lỗi (chỉ lỗi đánh máy "một só" ở câu 2).
 */
import type { Exam, Question, Topic, TopicId } from './types';
import { bank } from './tv/bank';
import { CN_DE_CUONG_SOURCE } from './cn/deCuong';

export const CN_EXAM_MIN = 35;

const COLORS = {
  sky: { accent: 'bg-sky-100 text-sky-700', bar: 'bg-sky-500', soft: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-600', btn: 'bg-sky-500 border-sky-700 text-white hover:bg-sky-400' },
  amber: { accent: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500', soft: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', btn: 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300' },
  violet: { accent: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500', soft: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-600', btn: 'bg-violet-500 border-violet-700 text-white hover:bg-violet-400' },
  rose: { accent: 'bg-rose-100 text-rose-700', bar: 'bg-rose-500', soft: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', btn: 'bg-rose-500 border-rose-700 text-white hover:bg-rose-400' },
};

export const CN_TOPICS: Topic[] = [
  {
    id: 'cn-doi-song',
    subject: 'cn',
    name: 'Công nghệ trong đời sống',
    description: 'Vai trò của sản phẩm công nghệ; mặt trái khi dùng công nghệ không hợp lí; sản phẩm công nghệ quen thuộc.',
    tips: [
      'Vai trò: Tiện nghi – Nhu cầu – Năng suất – Môi trường.',
      '7 mặt trái: Ô – Tư – Sức – Tinh – Giao – Tin – Lệ (ô nhiễm, tư duy, sức khoẻ, tinh thần, giao tiếp, thông tin, lệ thuộc).',
      'Hạn chế tác hại: dùng đúng mục đích, đúng giờ – chơi ngoài trời – phân loại rác thải điện tử.',
    ],
    emoji: '🌍',
    ...COLORS.sky,
  },
  {
    id: 'cn-sang-che',
    subject: 'cn',
    name: 'Nhà sáng chế',
    description: 'Sáng chế và vai trò; Ê-đi-xơn, Giêm Oát, Gra-ham Beo; đức tính của nhà sáng chế.',
    tips: [
      'Ê-đi-xơn: Đèn – Phim – Âm (bóng đèn sợi đốt, máy chiếu phim, máy ghi âm).',
      'Giêm Oát → động cơ hơi nước. Gra-ham Beo (Bell = chuông) → điện thoại.',
      'Rô-bốt → tự động hoá · Internet → thông tin · Pin mặt trời → năng lượng sạch.',
      'Đức tính: Chăm – Tò mò – Quan sát – Kiên trì – Sáng tạo – Nhẫn nại.',
    ],
    emoji: '💡',
    ...COLORS.amber,
  },
  {
    id: 'cn-thiet-ke',
    subject: 'cn',
    name: 'Thiết kế sản phẩm',
    description: 'Thiết kế là gì, vai trò của thiết kế, các công việc chính khi thiết kế sản phẩm.',
    tips: [
      'Thiết kế = quá trình SÁNG TẠO tạo ra sản phẩm đáp ứng TỐT HƠN nhu cầu.',
      'Vai trò: sản phẩm Mới – Đẹp – Độc đáo – Thuận tiện.',
      '4 việc theo thứ tự: Ý – Vẽ – Làm – Sửa (ý tưởng → phác thảo, chọn vật liệu → làm mẫu → đánh giá, hoàn thiện).',
    ],
    emoji: '✏️',
    ...COLORS.violet,
  },
  {
    id: 'cn-dien-thoai',
    subject: 'cn',
    name: 'Sử dụng điện thoại',
    description: 'Bộ phận và tác dụng của điện thoại; dùng điện thoại an toàn, lịch sự; số điện thoại khẩn cấp.',
    tips: [
      'Màn hình → nhìn · Mi-crô → nói vào · Loa → nghe ra.',
      'KHÔNG: vừa sạc vừa chơi – gọi ở trạm xăng – nói to nơi công cộng – cho người lạ thông tin.',
      '111 Bé · 112 Cứu nạn · 113 Ba – Bắt trộm · 114 Bốn – Bốc cháy · 115 Năm – Nằm viện.',
    ],
    emoji: '📱',
    ...COLORS.rose,
  },
];

export const CN_LEARNING_PATH: { id: string; title: string; emoji: string; description: string; topics: TopicId[]; subject: 'cn' }[] = [
  { id: 'cn-1', subject: 'cn', title: 'Công nghệ trong đời sống', emoji: '🌍', description: 'Vai trò, mặt trái của công nghệ.', topics: ['cn-doi-song'] },
  { id: 'cn-2', subject: 'cn', title: 'Nhà sáng chế', emoji: '💡', description: 'Ê-đi-xơn, Giêm Oát, Gra-ham Beo; đức tính nhà sáng chế.', topics: ['cn-sang-che'] },
  { id: 'cn-3', subject: 'cn', title: 'Thiết kế sản phẩm', emoji: '✏️', description: 'Khái niệm, vai trò, 4 công việc chính.', topics: ['cn-thiet-ke'] },
  { id: 'cn-4', subject: 'cn', title: 'Sử dụng điện thoại', emoji: '📱', description: 'Bộ phận, an toàn, số khẩn cấp.', topics: ['cn-dien-thoai'] },
];

const D = bank('cn-doi-song');
const S = bank('cn-sang-che');
const T = bank('cn-thiet-ke');
const P = bank('cn-dien-thoai');
const dc = (cau: number) => `${CN_DE_CUONG_SOURCE} – câu ${cau}`;
const VAR = 'Theo dạng đề cương CK1 Công nghệ';

const NK = ['Nên làm', 'Không nên làm'];
const VT = ['Là vai trò', 'Không phải'];
const MT = ['Là mặt trái', 'Không phải'];
const DT = ['Cần có', 'Không phải'];
const BUOC = [
  'Hình thành ý tưởng về sản phẩm',
  'Vẽ phác thảo sản phẩm, lựa chọn vật liệu và dụng cụ',
  'Làm sản phẩm mẫu',
  'Đánh giá và hoàn thiện sản phẩm',
];

const QUESTIONS_CN: Question[] = [
  // ===== Công nghệ trong đời sống =====
  D.mc('cnd1', 'Sản phẩm công nghệ có vai trò gì trong đời sống?', [
    'Mang lại sự tiện nghi, đáp ứng nhu cầu của con người, nâng cao năng suất lao động, giúp xử lí các vấn đề môi trường',
    'Chỉ dùng để giải trí',
    'Làm cho con người không cần lao động nữa',
    'Chỉ có ích trong các nhà máy',
  ], 0, 'Vai trò của sản phẩm công nghệ: mang lại sự tiện nghi, đáp ứng nhu cầu đa dạng, nâng cao năng suất lao động, xử lí các vấn đề môi trường.\nMẹo nhớ: Tiện nghi – Nhu cầu – Năng suất – Môi trường.', dc(1)),
  D.match('cnd2', 'Ý nào là VAI TRÒ của sản phẩm công nghệ trong đời sống?', [
    ['Mang lại sự tiện nghi cho con người', VT[0]],
    ['Làm con người lệ thuộc vào công nghệ', VT[1]],
    ['Đáp ứng các nhu cầu đa dạng của con người', VT[0]],
    ['Giúp nâng cao năng suất lao động', VT[0]],
    ['Gây ô nhiễm môi trường', VT[1]],
    ['Xử lí các vấn đề môi trường, tạo môi trường sống lành mạnh', VT[0]],
  ], '4 vai trò: Tiện nghi – Nhu cầu – Năng suất – Môi trường.\n"Lệ thuộc", "ô nhiễm" là MẶT TRÁI khi dùng công nghệ không hợp lí.', dc(1), 1),
  D.mc('cnd3', 'Nhờ máy gặt đập liên hợp, người nông dân thu hoạch lúa nhanh hơn rất nhiều lần so với gặt tay. Đó là vai trò nào của sản phẩm công nghệ?', [
    'Nâng cao năng suất lao động',
    'Xử lí các vấn đề môi trường',
    'Giúp con người liên lạc với nhau',
    'Giúp con người giải trí',
  ], 0, 'Làm được nhiều việc hơn trong cùng thời gian = nâng cao năng suất lao động.', VAR),
  D.mc('cnd4', 'Nhà máy xử lí rác thải, máy lọc nước thể hiện vai trò nào của sản phẩm công nghệ?', [
    'Xử lí các vấn đề môi trường, tạo môi trường sống lành mạnh',
    'Nâng cao năng suất lao động',
    'Giúp con người di chuyển nhanh',
    'Giúp chiếu sáng ban đêm',
  ], 0, 'Xử lí rác, làm sạch nước → giúp xử lí các vấn đề môi trường, tạo môi trường sống lành mạnh.', VAR),
  D.match('cnd5', 'Ý nào là MẶT TRÁI khi sử dụng công nghệ không an toàn, không hợp lí?', [
    ['Gây ô nhiễm môi trường', MT[0]],
    ['Giảm tư duy và sáng tạo', MT[0]],
    ['Giúp con người liên lạc nhanh chóng', MT[1]],
    ['Ảnh hưởng tới sức khoẻ', MT[0]],
    ['Đe doạ tinh thần', MT[0]],
    ['Nâng cao năng suất lao động', MT[1]],
  ], 'Mặt trái: Ô – Tư – Sức – Tinh – Giao – Tin – Lệ.\nLiên lạc nhanh, năng suất cao là VAI TRÒ (mặt tốt) của công nghệ.', dc(2), 1),
  D.match('cnd6', 'Ý nào là MẶT TRÁI khi sử dụng công nghệ không an toàn, không hợp lí?', [
    ['Giảm giao tiếp trực tiếp với mọi người xung quanh', MT[0]],
    ['Mang lại sự tiện nghi', MT[1]],
    ['Mất an toàn thông tin', MT[0]],
    ['Lệ thuộc vào công nghệ', MT[0]],
    ['Đáp ứng nhu cầu đa dạng của con người', MT[1]],
  ], 'Mặt trái: Ô – Tư – Sức – Tinh – Giao – Tin – Lệ (ô nhiễm, tư duy, sức khoẻ, tinh thần, giao tiếp, thông tin, lệ thuộc).', dc(2), 1),
  D.input('cnd7', 'Điền từ còn thiếu:\nViệc gì bạn Nam cũng tra trên mạng, không chịu tự suy nghĩ. Bạn Nam đang bị … vào công nghệ.', 'lệ thuộc',
    'Không tự làm được nếu thiếu công nghệ = lệ thuộc vào công nghệ.\nMẹo nhớ 7 mặt trái: Ô – Tư – Sức – Tinh – Giao – Tin – Lệ.', VAR),
  D.match('cnd8', 'Để hạn chế tác hại của công nghệ trong học tập và sinh hoạt, việc nào nên làm, việc nào không nên làm?', [
    ['Chỉ dùng ti vi, máy tính, điện thoại đúng mục đích học tập, giải trí với thời gian hợp lí', NK[0]],
    ['Chơi điện tử đến khuya mới đi ngủ', NK[1]],
    ['Tích cực tham gia các hoạt động vui chơi ngoài trời', NK[0]],
    ['Chỉ nhắn tin, ít khi trò chuyện trực tiếp với gia đình', NK[1]],
    ['Phân loại rác thải điện tử đúng nơi quy định', NK[0]],
    ['Vứt pin cũ chung với rác sinh hoạt', NK[1]],
  ], 'Nên làm: dùng đúng mục đích, đúng giờ – chơi ngoài trời, trò chuyện trực tiếp – phân loại rác thải điện tử.', dc(2), 1),
  D.tf('cnd9', 'Xem ti vi, chơi điện tử liên tục quá lâu có thể ảnh hưởng tới sức khoẻ, nhất là đôi mắt.', true,
    'ĐÚNG. Đây là mặt trái "ảnh hưởng tới sức khoẻ" khi dùng công nghệ không hợp lí.', VAR),
  D.tf('cnd10', 'Điện thoại hỏng, pin cũ nên vứt chung với rác sinh hoạt.', false,
    'SAI. Đó là rác thải điện tử, cần phân loại và bỏ đúng nơi quy định để không gây ô nhiễm môi trường.', dc(2)),
  D.tf('cnd11', 'Bạn Lan chép đáp án trên mạng thay vì tự làm bài. Việc này làm giảm tư duy và sáng tạo.', true,
    'ĐÚNG. Không tự suy nghĩ → giảm tư duy và sáng tạo.', VAR),
  D.match('cnd12', 'Nối sản phẩm công nghệ với lợi ích của nó.', [
    ['Bóng đèn điện, đèn học', 'Chiếu sáng ban đêm để học tập, làm việc'],
    ['Điện thoại', 'Liên lạc nhanh chóng với người ở xa'],
    ['Xe máy, ô tô', 'Di chuyển nhanh, tiết kiệm thời gian, sức lực'],
    ['Tủ lạnh', 'Bảo quản thức ăn được lâu'],
  ], 'Đèn → chiếu sáng · Điện thoại → liên lạc · Xe → di chuyển nhanh · Tủ lạnh → bảo quản thức ăn.', dc(13), 1),
  D.mc('cnd13', 'Sản phẩm công nghệ nào giúp con người di chuyển nhanh chóng, tiết kiệm thời gian và sức lực?', [
    'Ô tô',
    'Đèn học',
    'Điện thoại',
    'Quạt điện',
  ], 0, 'Xe máy, ô tô giúp con người di chuyển nhanh chóng, thuận tiện, tiết kiệm thời gian và sức lực.', dc(13)),
  D.self('cnd14', 'Nêu một số mặt trái khi sử dụng công nghệ không an toàn, không hợp lí. Em cần làm gì để hạn chế những tác hại đó?',
    '• Mặt trái: gây ô nhiễm môi trường, giảm tư duy và sáng tạo, ảnh hưởng tới sức khoẻ, đe doạ tinh thần, giảm giao tiếp trực tiếp, mất an toàn thông tin, lệ thuộc vào công nghệ.\n• Việc làm: chỉ dùng ti vi, máy tính, điện thoại đúng mục đích với thời gian hợp lí; tích cực vui chơi ngoài trời, trò chuyện trực tiếp với gia đình, bạn bè; phân loại rác thải điện tử đúng nơi quy định.',
    'Mẹo nhớ: Ô – Tư – Sức – Tinh – Giao – Tin – Lệ.', dc(2)),

  // ===== Nhà sáng chế =====
  S.match('cns1', 'Nối tên sáng chế với vai trò phù hợp trong đời sống và sự phát triển công nghệ.', [
    ['Điện thoại', 'Giúp con người liên lạc, trao đổi thông tin nhanh chóng'],
    ['Tấm pin mặt trời', 'Giúp phát triển công nghệ năng lượng sạch'],
    ['Rô-bốt công nghiệp', 'Thúc đẩy công nghệ tự động hoá phát triển'],
    ['Mạng Internet', 'Thúc đẩy công nghệ thông tin phát triển'],
  ], 'Điện thoại – liên lạc · Pin mặt trời – năng lượng sạch · Rô-bốt – tự động hoá · Internet – thông tin.', dc(3), 1),
  S.mc('cns2', 'Những sản phẩm công nghệ nào là sáng chế của Tô-mát Ê-đi-xơn?', [
    'Bóng đèn sợi đốt, máy chiếu phim, máy ghi âm',
    'Điện thoại, máy bay, ô tô',
    'Động cơ hơi nước, tàu hoả',
    'Máy tính, mạng Internet',
  ], 0, 'Ê-đi-xơn sáng chế bóng đèn sợi đốt, máy chiếu phim, máy ghi âm.\nMẹo nhớ: Đèn – Phim – Âm.', dc(4)),
  S.mc('cns3', 'Giêm Oát (James Watt) đã sáng chế ra sản phẩm công nghệ gì?', [
    'Động cơ hơi nước',
    'Bóng đèn sợi đốt',
    'Điện thoại',
    'Máy ghi âm',
  ], 0, 'Giêm Oát sáng chế ra động cơ hơi nước.\nMẹo nhớ: Oát → hơi nước.', dc(5)),
  S.mc('cns4', 'Ai là người sáng chế ra chiếc điện thoại đầu tiên trên thế giới?', [
    'A-lếch-xan-đơ Gra-ham Beo',
    'Tô-mát Ê-đi-xơn',
    'Giêm Oát',
    'Anh em nhà Rai-tơ',
  ], 0, 'Người sáng chế ra chiếc điện thoại đầu tiên là A-lếch-xan-đơ Gra-ham Beo (Alexander Graham Bell).\nMẹo nhớ: Bell = cái chuông → điện thoại reo.', dc(6)),
  S.match('cns5', 'Nối nhà sáng chế với sáng chế của họ.', [
    ['Tô-mát Ê-đi-xơn', 'Bóng đèn sợi đốt'],
    ['Giêm Oát', 'Động cơ hơi nước'],
    ['A-lếch-xan-đơ Gra-ham Beo', 'Điện thoại'],
  ], 'Ê-đi-xơn – bóng đèn · Oát – hơi nước · Beo – điện thoại.', VAR, 1),
  S.tf('cns6', 'Máy ghi âm là sáng chế của Tô-mát Ê-đi-xơn.', true, 'ĐÚNG. Ê-đi-xơn: Đèn – Phim – Âm.', dc(4)),
  S.tf('cns7', 'Giêm Oát là người sáng chế ra bóng đèn sợi đốt.', false, 'SAI. Bóng đèn sợi đốt là của Ê-đi-xơn; Giêm Oát sáng chế ra động cơ hơi nước.', VAR),
  S.input('cns8', 'Điền từ còn thiếu:\nRô-bốt công nghiệp thúc đẩy công nghệ … phát triển.', ['tự động hoá', 'tự động hóa'],
    'Rô-bốt tự làm việc thay người → thúc đẩy công nghệ tự động hoá.', dc(3)),
  S.mc('cns9', 'Tấm pin mặt trời có vai trò gì?', [
    'Giúp phát triển công nghệ năng lượng sạch',
    'Thúc đẩy công nghệ tự động hoá phát triển',
    'Thúc đẩy công nghệ thông tin phát triển',
    'Giúp con người liên lạc nhanh chóng',
  ], 0, 'Pin mặt trời biến ánh nắng thành điện, không gây ô nhiễm → phát triển công nghệ năng lượng sạch.', dc(3)),
  S.mc('cns10', 'Sáng chế có vai trò như thế nào?', [
    'Tạo ra sản phẩm mới, cải tiến sản phẩm, thúc đẩy công nghệ phát triển, giúp đời sống tiện nghi và văn minh hơn',
    'Chỉ giúp nhà sáng chế nổi tiếng',
    'Làm cho công nghệ chậm phát triển',
    'Chỉ dùng trong phòng thí nghiệm',
  ], 0, 'Sáng chế góp phần tạo ra sản phẩm mới, cải tiến sản phẩm, thúc đẩy sự phát triển của công nghệ, giúp đời sống con người tiện nghi và văn minh hơn.', dc(7)),
  S.match('cns11', 'Đức tính nào CẦN CÓ để trở thành nhà sáng chế?', [
    ['Chăm chỉ học tập', DT[0]],
    ['Tò mò khoa học', DT[0]],
    ['Dễ bỏ cuộc khi gặp khó khăn', DT[1]],
    ['Có óc quan sát', DT[0]],
    ['Kiên trì theo đuổi ước mơ', DT[0]],
    ['Lười suy nghĩ', DT[1]],
  ], 'Đức tính nhà sáng chế: Chăm – Tò mò – Quan sát – Kiên trì – Sáng tạo – Nhẫn nại.', dc(7), 1),
  S.match('cns12', 'Đức tính nào CẦN CÓ để trở thành nhà sáng chế?', [
    ['Có ý tưởng sáng tạo', DT[0]],
    ['Chỉ làm theo người khác, không tự nghĩ', DT[1]],
    ['Nhẫn nại, chấp nhận khó khăn, thách thức', DT[0]],
    ['Sợ làm sai nên không dám thử', DT[1]],
  ], 'Nhà sáng chế cần có ý tưởng sáng tạo, nhẫn nại, dám chấp nhận khó khăn, thách thức.', dc(7), 1),
  S.tf('cns13', 'Ê-đi-xơn đã thử rất nhiều lần mới làm được bóng đèn sợi đốt dùng lâu. Điều đó cho thấy nhà sáng chế cần kiên trì, nhẫn nại.', true,
    'ĐÚNG. Kiên trì, nhẫn nại, chấp nhận khó khăn là đức tính cần có của nhà sáng chế.', VAR),
  S.self('cns14', 'Sáng chế có vai trò như thế nào? Hãy nêu đức tính cần có để trở thành nhà sáng chế.',
    '• Vai trò: tạo ra sản phẩm mới, cải tiến sản phẩm, thúc đẩy sự phát triển của công nghệ, giúp đời sống con người tiện nghi và văn minh hơn.\n• Đức tính: chăm chỉ học tập, tò mò khoa học, có óc quan sát, kiên trì theo đuổi ước mơ, có ý tưởng sáng tạo, nhẫn nại, chấp nhận khó khăn, thách thức.',
    'Mẹo nhớ: Chăm – Tò mò – Quan sát – Kiên trì – Sáng tạo – Nhẫn nại.', dc(7)),

  // ===== Thiết kế sản phẩm =====
  T.mc('cnt1', 'Thiết kế là gì?', [
    'Là quá trình sáng tạo để tạo ra sản phẩm đáp ứng tốt hơn nhu cầu của con người',
    'Là sao chép lại một sản phẩm có sẵn',
    'Là mang sản phẩm đi bán',
    'Là sửa chữa đồ dùng bị hỏng',
  ], 0, 'Thiết kế là quá trình sáng tạo để tạo ra sản phẩm đáp ứng tốt hơn nhu cầu của con người.', dc(8)),
  T.input('cnt2', 'Điền từ còn thiếu:\nThiết kế là quá trình … để tạo ra sản phẩm đáp ứng tốt hơn nhu cầu của con người.', 'sáng tạo',
    'Thiết kế là quá trình SÁNG TẠO.', dc(8)),
  T.mc('cnt3', 'Vai trò của thiết kế trong cuộc sống là gì?', [
    'Giúp tạo ra sản phẩm mới đáp ứng nhu cầu của con người, đẹp, độc đáo và sử dụng thuận tiện',
    'Giúp sản phẩm đắt tiền hơn',
    'Chỉ để trang trí cho đẹp',
    'Làm sản phẩm khó sử dụng hơn',
  ], 0, 'Thiết kế giúp tạo ra sản phẩm mới đáp ứng nhu cầu của con người, đẹp, độc đáo và sử dụng thuận tiện.\nMẹo nhớ: Mới – Đẹp – Độc đáo – Thuận tiện.', dc(9)),
  T.order('cnt4', 'Sắp xếp các công việc chính của thiết kế sản phẩm công nghệ theo đúng thứ tự.', BUOC,
    '① Hình thành ý tưởng → ② Vẽ phác thảo, chọn vật liệu và dụng cụ → ③ Làm sản phẩm mẫu → ④ Đánh giá và hoàn thiện.\nMẹo nhớ: Ý – Vẽ – Làm – Sửa.', dc(10), 1),
  T.mc('cnt5', 'Công việc ĐẦU TIÊN khi thiết kế sản phẩm là gì?', [
    'Hình thành ý tưởng về sản phẩm',
    'Làm sản phẩm mẫu',
    'Đánh giá và hoàn thiện sản phẩm',
    'Vẽ phác thảo sản phẩm',
  ], 0, 'Phải có ý tưởng trước rồi mới vẽ, làm, sửa.\nMẹo nhớ: Ý – Vẽ – Làm – Sửa.', dc(10)),
  T.mc('cnt6', 'Làm xong sản phẩm mẫu, em cần làm gì tiếp theo?', [
    'Đánh giá và hoàn thiện sản phẩm',
    'Hình thành ý tưởng về sản phẩm',
    'Vẽ phác thảo sản phẩm',
    'Bỏ sản phẩm đi làm cái khác',
  ], 0, 'Sau khi làm mẫu → đánh giá xem sản phẩm đã tốt chưa, rồi sửa cho hoàn thiện (bước cuối).', dc(10)),
  T.input('cnt7', 'Điền từ còn thiếu:\nVẽ … sản phẩm, lựa chọn vật liệu và dụng cụ.', 'phác thảo',
    'Bước 2: vẽ phác thảo sản phẩm, lựa chọn vật liệu và dụng cụ.', dc(10)),
  T.match('cnt8', 'Bạn Lan làm hộp đựng bút từ vỏ chai nhựa. Nối mỗi việc Lan làm với công việc thiết kế tương ứng.', [
    ['Lan nghĩ: mình sẽ làm hộp đựng bút từ vỏ chai nhựa', BUOC[0]],
    ['Lan vẽ hình hộp bút ra giấy, chuẩn bị vỏ chai, kéo, giấy màu', BUOC[1]],
    ['Lan cắt, dán thành chiếc hộp bút đầu tiên', BUOC[2]],
    ['Lan thấy hộp hơi chênh nên dán thêm đáy cho chắc', BUOC[3]],
  ], 'Nghĩ ra → Ý tưởng · Vẽ + chuẩn bị đồ → Phác thảo, chọn vật liệu · Cắt dán → Làm mẫu · Thấy chưa tốt, sửa → Đánh giá, hoàn thiện.', VAR, 1),
  T.tf('cnt9', 'Thiết kế giúp tạo ra sản phẩm đẹp, độc đáo và sử dụng thuận tiện.', true, 'ĐÚNG. Đó là vai trò của thiết kế.', dc(9)),
  T.tf('cnt10', 'Khi thiết kế, ta làm sản phẩm mẫu trước rồi mới hình thành ý tưởng.', false,
    'SAI. Hình thành ý tưởng là việc ĐẦU TIÊN; làm sản phẩm mẫu là việc thứ ba.', dc(10)),
  T.self('cnt11', 'Nêu một số công việc chính của thiết kế sản phẩm công nghệ.',
    '• Hình thành ý tưởng về sản phẩm.\n• Vẽ phác thảo sản phẩm, lựa chọn vật liệu và dụng cụ.\n• Làm sản phẩm mẫu.\n• Đánh giá và hoàn thiện sản phẩm.',
    'Mẹo nhớ: Ý – Vẽ – Làm – Sửa.', dc(10)),

  // ===== Sử dụng điện thoại =====
  P.input('cnp1', 'Chọn từ (loa, mi-crô, liên lạc, màn hình, khẩn cấp) điền vào chỗ chấm:\nĐiện thoại là phương tiện giúp con người …, trao đổi thông tin với nhau một cách nhanh chóng và thuận tiện.', 'liên lạc',
    'Điện thoại giúp con người liên lạc, trao đổi thông tin nhanh chóng, thuận tiện.', dc(11)),
  P.input('cnp2', 'Chọn từ (loa, mi-crô, liên lạc, màn hình, khẩn cấp) điền vào chỗ chấm:\nTrên điện thoại di động, … giúp hiển thị thông tin, hình ảnh.', 'màn hình',
    'Màn hình → nhìn thấy thông tin, hình ảnh.', dc(11)),
  P.input('cnp3', 'Chọn từ (loa, mi-crô, liên lạc, màn hình, khẩn cấp) điền vào chỗ chấm:\n… thu âm thanh giọng nói của người gọi.', ['mi-crô', 'mi-cro', 'micro', 'micrô', 'mi crô'],
    'Mi-crô → thu giọng nói (mình nói vào mi-crô).', dc(11)),
  P.input('cnp4', 'Chọn từ (loa, mi-crô, liên lạc, màn hình, khẩn cấp) điền vào chỗ chấm:\n… phát ra âm thanh của người nghe.', 'loa',
    'Loa → phát ra âm thanh (mình nghe từ loa).', dc(11)),
  P.input('cnp5', 'Chọn từ (loa, mi-crô, liên lạc, màn hình, khẩn cấp) điền vào chỗ chấm:\nKhi gặp tình huống nguy hiểm như cháy nổ, tai nạn, trộm cướp, em có thể dùng điện thoại gọi tới các số điện thoại … (113, 114, 115) để được trợ giúp.', 'khẩn cấp',
    '113, 114, 115 là các số điện thoại khẩn cấp.', dc(11)),
  P.match('cnp6', 'Nối bộ phận của điện thoại với tác dụng của nó.', [
    ['Màn hình', 'Hiển thị thông tin, hình ảnh'],
    ['Mi-crô', 'Thu âm thanh giọng nói của người gọi'],
    ['Loa', 'Phát ra âm thanh cho người nghe'],
  ], 'Màn hình → nhìn · Mi-crô → nói vào · Loa → nghe ra.', dc(11), 1),
  P.match('cnp7', 'Việc nào NÊN làm, việc nào KHÔNG nên làm khi sử dụng điện thoại?', [
    ['Vừa cắm sạc pin điện thoại vừa chơi trò chơi hoặc xem phim', NK[1]],
    ['Chuyển điện thoại sang chế độ im lặng hoặc rung khi ở thư viện, rạp chiếu phim', NK[0]],
    ['Gọi điện thoại hoặc sử dụng điện thoại khi đang ở trạm xăng dầu', NK[1]],
    ['Giữ khoảng cách hợp lí từ mắt đến màn hình, không dùng điện thoại liên tục quá lâu', NK[0]],
    ['Nói chuyện điện thoại quá to ở nơi công cộng', NK[1]],
    ['Chỉ nghe và gọi cho người quen biết; không chia sẻ thông tin cá nhân cho người lạ', NK[0]],
  ], 'KHÔNG nên: vừa sạc vừa chơi – dùng ở trạm xăng – nói to nơi công cộng.\nNÊN: im lặng nơi yên tĩnh – giữ khoảng cách mắt – chỉ liên lạc người quen.', dc(12), 1.5),
  P.match('cnp8', 'Nối số điện thoại khẩn cấp với ý nghĩa của nó.', [
    ['111', 'Tổng đài quốc gia bảo vệ trẻ em'],
    ['112', 'Tìm kiếm, cứu nạn'],
    ['113', 'Công an'],
    ['114', 'Cứu hoả'],
    ['115', 'Cấp cứu y tế'],
  ], '111 Bé · 112 Cứu nạn · 113 Ba – Bắt trộm · 114 Bốn – Bốc cháy · 115 Năm – Nằm viện.', dc(14), 1),
  P.mc('cnp9', 'Thấy nhà hàng xóm bị cháy, em gọi ngay số điện thoại nào?', ['114', '113', '115', '111'], 0,
    '114 – Cứu hoả. Mẹo nhớ: Bốn – Bốc cháy.', VAR),
  P.mc('cnp10', 'Có người bị tai nạn chảy nhiều máu, cần xe cấp cứu. Em gọi số nào?', ['115', '113', '114', '112'], 0,
    '115 – Cấp cứu y tế. Mẹo nhớ: Năm – Nằm viện.', VAR),
  P.mc('cnp11', 'Em thấy kẻ trộm đang lẻn vào nhà hàng xóm. Em báo người lớn và gọi số nào?', ['113', '114', '115', '111'], 0,
    '113 – Công an. Mẹo nhớ: Ba – Bắt trộm.', VAR),
  P.mc('cnp12', 'Số điện thoại của Tổng đài quốc gia bảo vệ trẻ em là:', ['111', '112', '113', '115'], 0,
    '111 – Tổng đài quốc gia bảo vệ trẻ em.', dc(14)),
  P.mc('cnp13', 'Số điện thoại 112 dùng để gọi:', ['Tìm kiếm, cứu nạn', 'Công an', 'Cứu hoả', 'Cấp cứu y tế'], 0,
    '112 – Tìm kiếm, cứu nạn.', dc(14)),
  P.match('cnp14', 'Việc nào NÊN làm, việc nào KHÔNG nên làm khi sử dụng điện thoại?', [
    ['Để điện thoại ở chế độ im lặng trong giờ học', NK[0]],
    ['Cho người lạ trên mạng biết địa chỉ nhà, tên trường', NK[1]],
    ['Vừa đi qua đường vừa nhìn điện thoại', NK[1]],
    ['Gọi điện trêu đùa vào số 113, 114, 115', NK[1]],
    ['Cho mắt nghỉ, nhìn ra xa sau một lúc dùng điện thoại', NK[0]],
  ], 'Không chia sẻ thông tin cá nhân cho người lạ; không vừa đi vừa nhìn điện thoại; số khẩn cấp chỉ gọi khi thật sự cần.', VAR, 1),
  P.tf('cnp15', 'Có thể vừa cắm sạc pin vừa chơi trò chơi trên điện thoại.', false,
    'SAI. Vừa sạc vừa chơi làm máy nóng, hại pin, có thể gây cháy nổ.', dc(12)),
  P.tf('cnp16', 'Không nên gọi điện thoại khi đang ở trạm xăng dầu.', true,
    'ĐÚNG. Ở trạm xăng dầu dùng điện thoại có nguy cơ gây cháy nổ.', dc(12)),
];

export const CN_QUESTIONS: Question[] = QUESTIONS_CN;

const exam = (id: string, title: string, questionIds: string[]): Exam => ({
  id,
  title,
  source: CN_DE_CUONG_SOURCE,
  durationMin: CN_EXAM_MIN,
  questionIds,
  subject: 'cn',
});

export const CN_EXAMS: Exam[] = [
  // Số 1: đúng các câu trong đề cương
  exam('cn-de-cuong-1', 'Đề cương CK1 số 1', ['cnd1', 'cnd2', 'cnd5', 'cnd8', 'cnd12', 'cns1', 'cns2', 'cns3', 'cns4', 'cns10', 'cns11',
    'cnt1', 'cnt3', 'cnt4', 'cnp1', 'cnp2', 'cnp3', 'cnp4', 'cnp5', 'cnp7', 'cnp8']),
  // Số 2, 3: cùng dạng, đổi tình huống (số 3 có thêm vài câu trọng tâm của đề cương)
  exam('cn-de-cuong-2', 'Đề cương CK1 số 2', ['cnd3', 'cnd4', 'cnd6', 'cnd7', 'cnd9', 'cnd11', 'cns5', 'cns7', 'cns8', 'cns12',
    'cnt2', 'cnt5', 'cnt8', 'cnt10', 'cnp6', 'cnp9', 'cnp12', 'cnp14']),
  exam('cn-de-cuong-3', 'Đề cương CK1 số 3', ['cnd2', 'cnd10', 'cnd13', 'cns1', 'cns6', 'cns9', 'cns13', 'cnt4', 'cnt6', 'cnt7',
    'cnt9', 'cnp7', 'cnp8', 'cnp10', 'cnp11', 'cnp13', 'cnp15', 'cnp16']),
];
