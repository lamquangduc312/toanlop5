/**
 * Môn Khoa học lớp 5 – Học kỳ 1 (bộ Kết nối tri thức).
 * Nguồn: Đề cương ôn tập cuối học kì I môn Khoa học – Lớp 5A7 (4 ảnh chụp trong thư mục Khoa_hoc), đã có đáp án.
 *
 * Ghi chú:
 *  - Thẻ học thuộc (tab "🧠 Học thuộc") ở src/kh/deCuong.ts – câu sinh tự động mã `dc-…`.
 *  - Câu luyện / đề: mỗi câu đề cương viết lại thành dạng chấm được (trắc nghiệm, Đúng/Sai, nối, điền)
 *    + câu "Theo dạng đề cương" đổi ví dụ để bé không chỉ thuộc vẹt.
 *  - Câu nối cột Năng lượng câu 2 trong ảnh vẽ tay khó nhìn → đáp án theo kiến thức: ô tô đồ chơi – pin, đun nước – than, xe máy – xăng, tivi – điện.
 */
import type { Exam, Question, Topic, TopicId } from './types';
import { bank } from './tv/bank';
import { DE_CUONG_SOURCE, MEMO_QUESTIONS } from './kh/deCuong';

export const KH_EXAM_MIN = 35;

const COLORS = {
  teal: { accent: 'bg-teal-100 text-teal-700', bar: 'bg-teal-500', soft: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-600', btn: 'bg-teal-500 border-teal-700 text-white hover:bg-teal-400' },
  yellow: { accent: 'bg-yellow-100 text-yellow-800', bar: 'bg-yellow-500', soft: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', btn: 'bg-yellow-400 border-yellow-600 text-yellow-950 hover:bg-yellow-300' },
  fuchsia: { accent: 'bg-fuchsia-100 text-fuchsia-700', bar: 'bg-fuchsia-500', soft: 'bg-fuchsia-50', border: 'border-fuchsia-200', text: 'text-fuchsia-600', btn: 'bg-fuchsia-500 border-fuchsia-700 text-white hover:bg-fuchsia-400' },
};

export const KH_TOPICS: Topic[] = [
  {
    id: 'kh-chat',
    subject: 'kh',
    name: 'Chất',
    description: 'Thành phần của đất, bảo vệ đất; hỗn hợp, dung dịch; biến đổi trạng thái và biến đổi hoá học.',
    tips: [
      'Đất gồm 4 thành phần: Khoáng – Mùn – Nước – Khí.',
      'Hỗn hợp: trộn mà mỗi chất GIỮ NGUYÊN tính chất (cát + nước). Dung dịch: chất rắn TAN HẾT, phân bố ĐỀU (muối + nước).',
      'Biến đổi hoá học = CÓ CHẤT MỚI (sắt gỉ, giấy cháy, cơm thiu). Biến đổi trạng thái: vẫn là chất cũ (đá tan, nước sôi, nến chảy).',
      'Tách muối ra khỏi nước: làm BAY HƠI (phơi nắng, gió).',
    ],
    emoji: '🧪',
    ...COLORS.teal,
  },
  {
    id: 'kh-nang-luong',
    subject: 'kh',
    name: 'Năng lượng',
    description: 'Nguồn năng lượng, năng lượng sạch; an toàn khi có khí ga rò rỉ; dùng điện an toàn, tiết kiệm.',
    tips: [
      'Rò rỉ ga: KHOÁ van – MỞ cửa – BÁO người lớn. Không bật lửa, không bật quạt, đèn.',
      'Năng lượng sạch: Trời – Gió – Nước chảy. Gây ô nhiễm: than đá, xăng dầu, khí đốt.',
      'Điện an toàn: không tay ướt, không dây hỏng, không cắm nhiều thiết bị một ổ, không trú mưa dưới trạm biến áp.',
      'Tiết kiệm điện: tắt khi không dùng, bóng đèn tiết kiệm, điều hoà nhiệt độ hợp lí, ít mở tủ lạnh.',
    ],
    emoji: '⚡',
    ...COLORS.yellow,
  },
  {
    id: 'kh-sinh-san',
    subject: 'kh',
    name: 'Thực vật và động vật',
    description: 'Hoa và sự thụ phấn; cây mọc từ bộ phận của cây mẹ; động vật đẻ trứng, đẻ con.',
    tips: [
      'Hoa là cơ quan sinh sản. Nhị = đực, nhụy = cái. Đầu nhụy nhận hạt phấn = THỤ PHẤN.',
      'Thụ phấn nhờ côn trùng: Sặc sỡ – Thơm – Ngọt (lan, huệ, hồng). Nhờ gió: Nhỏ – Nhạt – Không cánh (cỏ, lúa, ngô).',
      'Cây mọc từ bộ phận cây mẹ: Thân – Rễ – Lá. Con đực tạo tinh trùng, con cái tạo trứng.',
      'Đẻ con: các con cho con bú (chuột, khỉ, mèo – cả cá heo, cá voi, dơi). Đẻ trứng: cá, chim, bò sát, côn trùng.',
    ],
    emoji: '🌸',
    ...COLORS.fuchsia,
  },
];

export const KH_LEARNING_PATH: { id: string; title: string; emoji: string; description: string; topics: TopicId[]; subject: 'kh' }[] = [
  { id: 'kh-1', subject: 'kh', title: 'Chất', emoji: '🧪', description: 'Đất, hỗn hợp – dung dịch, biến đổi của chất.', topics: ['kh-chat'] },
  { id: 'kh-2', subject: 'kh', title: 'Năng lượng', emoji: '⚡', description: 'Năng lượng sạch, an toàn khí ga, dùng điện an toàn – tiết kiệm.', topics: ['kh-nang-luong'] },
  { id: 'kh-3', subject: 'kh', title: 'Thực vật và động vật', emoji: '🌸', description: 'Thụ phấn, cây con mọc từ cây mẹ, đẻ trứng – đẻ con.', topics: ['kh-sinh-san'] },
];

const C = bank('kh-chat');
const N = bank('kh-nang-luong');
const S = bank('kh-sinh-san');
const dc = (chu: number, cau: number) => `${DE_CUONG_SOURCE} – Chủ đề ${chu} câu ${cau}`;
const VAR = 'Theo dạng đề cương CK1 Khoa học';

const NK = ['Nên làm', 'Không nên làm'];

const QUESTIONS_KH: Question[] = [
  // ===== Chủ đề 1: Chất =====
  C.mc('khc1', 'Đất gồm những thành phần chính nào?', [
    'Chất khoáng, mùn, nước, không khí',
    'Cát, sỏi, đá, nước',
    'Chất khoáng, nước, ánh sáng',
    'Mùn, rễ cây, giun đất, nước',
  ], 0, 'Thành phần chính của đất: chất khoáng, mùn, nước, không khí.\nMẹo nhớ: Khoáng – Mùn – Nước – Khí.', dc(1, 1)),
  C.match('khc2', 'Việc làm nào góp phần bảo vệ môi trường đất, phòng chống ô nhiễm đất? Chọn "Nên làm" hoặc "Không nên làm".', [
    ['Thu gom và xử lí rác thải, nước thải trước khi đưa ra môi trường', NK[0]],
    ['Lạm dụng phân bón hoá học và thuốc trừ sâu để tăng năng suất', NK[1]],
    ['Hạn chế sử dụng đồ nhựa và túi ni-lông khó phân huỷ', NK[0]],
    ['Chôn lấp trực tiếp rác thải nhựa và pin đã qua sử dụng xuống đất', NK[1]],
    ['Trồng cây gây rừng; phủ xanh đất trống, đồi trọc', NK[0]],
  ], 'Nên làm: thu gom, xử lí rác; bớt đồ nhựa, túi ni-lông; trồng cây gây rừng.\nPhân bón hoá học, thuốc trừ sâu, rác nhựa, pin làm đất bị ô nhiễm.', dc(1, 2), 1),
  C.mc('khc3', 'Hỗn hợp là gì?', [
    'Hai hay nhiều chất trộn với nhau, mỗi chất vẫn giữ nguyên tính chất của nó',
    'Hai chất trộn với nhau tạo thành một chất mới',
    'Một chất rắn tan hết trong nước',
    'Một chất duy nhất ở thể lỏng',
  ], 0, 'Hỗn hợp được tạo thành từ hai hay nhiều chất trộn vào với nhau. Trong hỗn hợp, mỗi chất vẫn giữ nguyên tính chất của nó.', dc(1, 3)),
  C.tf('khc4', 'Dung dịch là hỗn hợp của chất lỏng với chất rắn không hoà tan trong nó.', false, 'SAI. Trong dung dịch, chất rắn BỊ HOÀ TAN và phân bố đều.', dc(1, 4)),
  C.tf('khc5', 'Dung dịch là hỗn hợp của chất lỏng với chất rắn bị hoà tan và phân bố đều.', true, 'ĐÚNG. Đây chính là định nghĩa dung dịch (ví dụ: nước muối, nước đường).', dc(1, 4)),
  C.tf('khc6', 'Hỗn hợp cát và nước là một dung dịch vì cát lắng xuống đáy cốc.', false, 'SAI. Cát KHÔNG tan, lắng xuống đáy → chỉ là hỗn hợp, không phải dung dịch.', dc(1, 4)),
  C.tf('khc7', 'Để tách muối ra khỏi dung dịch nước muối, người ta dùng phương pháp làm bay hơi.', true, 'ĐÚNG. Nước bay hơi hết, muối còn lại.', dc(1, 4)),
  C.mc('khc8', 'Trường hợp nào dưới đây có sự biến đổi hoá học xảy ra?', [
    'Hoà tan đường vào cốc nước lọc',
    'Đinh sắt để lâu ngoài không khí ẩm bị gỉ sét',
    'Uốn cong một thanh dây đồng',
    'Cục nước đá tan chảy thành nước lỏng',
  ], 1, 'Đinh sắt bị gỉ → tạo ra chất mới là gỉ sắt → biến đổi hoá học.\nCác trường hợp còn lại không tạo chất mới.', dc(1, 5)),
  C.mc('khc9', 'Ở các vùng ven biển, người dân làm cách nào để tách được muối ăn từ nước biển?', [
    'Dẫn nước biển vào ruộng muối, phơi nắng và gió cho nước bay hơi hết',
    'Lọc nước biển qua giấy lọc',
    'Để nước biển lắng một đêm rồi gạn lấy nước',
    'Cho nước biển vào ngăn đá tủ lạnh',
  ], 0, 'Dùng phương pháp làm bay hơi: dẫn nước biển vào ruộng muối bằng phẳng, phơi dưới nắng và gió để nước bay hơi hết; chất rắn kết tinh còn lại là muối ăn.', dc(1, 6)),
  C.match('khc10', 'Nối mỗi ví dụ với sự biến đổi trạng thái của chất cho đúng.', [
    ['Cho nước vào khay để trong ngăn đá tủ lạnh', 'Lỏng → rắn'],
    ['Đun nước sôi trên bếp', 'Lỏng → khí'],
    ['Thắp nến: sáp nến gần ngọn lửa nóng chảy', 'Rắn → lỏng'],
    ['Khí ga được nén ở áp suất cao', 'Khí → lỏng'],
  ], 'Ngăn đá: nước lỏng → nước đá (rắn).\nĐun sôi: nước lỏng → hơi nước (khí).\nNến: sáp rắn → lỏng.\nNén khí ga: khí → lỏng.', dc(1, 7), 1),
  C.mc('khc11', 'Trường hợp nào dưới đây có sự biến đổi hoá học?', [
    'Đốt tờ giấy, giấy cháy thành tro',
    'Xé tờ giấy thành nhiều mảnh nhỏ',
    'Hoà muối vào nước',
    'Phơi quần áo ướt cho khô',
  ], 0, 'Giấy cháy thành tro → có chất mới → biến đổi hoá học.\nXé giấy, hoà muối, phơi khô quần áo: không tạo chất mới.', VAR),
  C.mc('khc12', 'Trường hợp nào chỉ là biến đổi trạng thái (KHÔNG tạo ra chất mới)?', [
    'Nước đá tan thành nước',
    'Cơm để lâu bị thiu',
    'Thanh sắt để ngoài mưa bị gỉ',
    'Gỗ cháy thành than',
  ], 0, 'Nước đá tan: rắn → lỏng, vẫn là nước → biến đổi trạng thái.\nCơm thiu, sắt gỉ, gỗ cháy đều tạo chất mới → biến đổi hoá học.', VAR),
  C.mc('khc13', 'Hỗn hợp nào dưới đây là dung dịch?', [
    'Nước đường (đường tan hết trong nước)',
    'Cát trộn với nước',
    'Gạo lẫn với sạn',
    'Dầu ăn đổ vào nước',
  ], 0, 'Đường tan hết, phân bố đều trong nước → dung dịch.\nCát, sạn, dầu ăn không tan → chỉ là hỗn hợp.', VAR),
  C.tf('khc14', 'Trong hỗn hợp, mỗi chất vẫn giữ nguyên tính chất của nó.', true, 'ĐÚNG. Ví dụ: hỗn hợp muối và tiêu – muối vẫn mặn, tiêu vẫn cay.', VAR),
  C.tf('khc15', 'Sắt bị gỉ là biến đổi hoá học vì tạo ra chất mới là gỉ sắt.', true, 'ĐÚNG. Có chất mới = biến đổi hoá học.', VAR),
  C.input('khc16', 'Đất gồm 4 thành phần chính: chất khoáng, nước, không khí và …', 'mùn', 'Đất gồm: chất khoáng, mùn, nước, không khí.\nMùn do xác động vật, thực vật phân huỷ tạo thành.', VAR),
  C.self('khc17', 'Nêu 3 ví dụ về sự biến đổi trạng thái của chất, chỉ rõ chất chuyển từ trạng thái nào sang trạng thái nào.',
    '• Nước trong ngăn đá: lỏng → rắn.\n• Đun nước sôi: lỏng → khí (hơi nước).\n• Thắp nến: sáp nến rắn → lỏng.',
    'Mỗi ví dụ nêu đủ 2 phần: việc làm + "từ trạng thái … sang trạng thái …".', dc(1, 7)),

  // ===== Chủ đề 2: Năng lượng =====
  N.mc('khn1', 'Khi phát hiện có mùi khí ga rò rỉ trong bếp, em cần thực hiện ngay việc làm nào?', [
    'Bật bếp ga kiểm tra xem lửa có cháy không',
    'Khoá van bình ga, mở hết các cửa cho thoáng khí và báo ngay cho người lớn',
    'Bật quạt điện và bật đèn chiếu sáng để tìm chỗ rò rỉ',
    'Dùng bật lửa soi quanh ống dẫn ga để kiểm tra',
  ], 1, 'Khoá van – Mở cửa – Báo người lớn.\nBật lửa, bật quạt, bật đèn có thể tạo tia lửa làm khí ga bốc cháy, nổ.', dc(2, 1)),
  N.match('khn2', 'Nối hoạt động với nguồn năng lượng cho phù hợp.', [
    ['Ô tô đồ chơi chạy', 'Pin'],
    ['Nước được đun nóng lên', 'Than'],
    ['Xe máy chạy', 'Xăng'],
    ['Tivi phát hình ảnh, âm thanh', 'Điện (lấy từ ổ điện)'],
  ], 'Ô tô đồ chơi – pin; đun nước – than; xe máy – xăng; tivi – điện.', dc(2, 2), 1),
  N.mc('khn3', 'Nguồn năng lượng nào dưới đây khi sử dụng gây ô nhiễm môi trường?', [
    'Năng lượng mặt trời',
    'Năng lượng gió',
    'Năng lượng nước chảy',
    'Năng lượng từ than đá, xăng dầu, khí đốt',
  ], 3, 'Đốt than đá, xăng dầu, khí đốt thải ra khói bụi, khí độc → ô nhiễm.\nMặt trời, gió, nước chảy là năng lượng sạch.', dc(2, 3)),
  N.match('khn4', 'Việc nào NÊN làm, việc nào KHÔNG nên làm để sử dụng điện an toàn và tiết kiệm?', [
    ['Phơi quần áo ướt lên dây dẫn điện ngoài sân', NK[1]],
    ['Báo ngay cho người lớn hoặc thợ điện khi thấy dây điện bị đứt, hở vỏ bọc cách điện', NK[0]],
    ['Đứng trú mưa dưới trạm biến áp hoặc dưới đường dây điện cao thế', NK[1]],
    ['Tắt các thiết bị điện khi ra khỏi phòng hoặc khi không sử dụng', NK[0]],
    ['Chạm tay ướt vào ổ cắm điện hoặc công tắc điện', NK[1]],
  ], 'Nên làm: báo người lớn khi thấy dây điện đứt, hở; tắt thiết bị khi không dùng.\nKhông nên: phơi đồ ướt lên dây điện, trú mưa dưới trạm biến áp, chạm tay ướt vào ổ cắm.\nNước dẫn điện → quần áo ướt, tay ướt gần điện rất nguy hiểm.', dc(2, 4), 1),
  N.mc('khn5', 'Con người có thể dùng những nguồn năng lượng sạch nào để thay thế dần chất đốt (than đá, xăng dầu, khí đốt)?', [
    'Năng lượng mặt trời, năng lượng gió, năng lượng nước chảy',
    'Than đá, dầu mỏ, khí đốt',
    'Củi, rơm rạ, than tổ ong',
    'Xăng, dầu diesel, ga',
  ], 0, 'Năng lượng sạch, tái tạo: mặt trời, gió, nước chảy.\nMẹo nhớ: Trời – Gió – Nước.', dc(2, 5)),
  N.mc('khn6', 'Việc nào giúp tránh tai nạn do điện?', [
    'Ngắt nguồn điện trước khi sửa chữa',
    'Cắm nhiều thiết bị vào cùng một ổ cắm',
    'Dùng dây nối bị hở vỏ',
    'Dùng máy sấy tóc trong phòng tắm ẩm ướt',
  ], 0, 'Ngắt nguồn điện khi sửa chữa là việc nên làm.\nCác việc còn lại dễ gây chập, cháy, điện giật.', dc(2, 6)),
  N.mc('khn7', 'Việc nào giúp tiết kiệm điện?', [
    'Mở cửa tủ lạnh thật lâu để chọn đồ',
    'Để điều hoà ở nhiệt độ thấp nhất',
    'Dùng bóng đèn tiết kiệm điện',
    'Bật đèn cả ngày dù phòng không có người',
  ], 2, 'Bóng đèn tiết kiệm điện tốn ít điện hơn.\nNên: tắt thiết bị khi không dùng, cài nhiệt độ điều hoà hợp lí, hạn chế mở tủ lạnh.', dc(2, 6)),
  N.mc('khn8', 'Gia đình bạn An bật bình nóng lạnh suốt cả ngày. Em nên khuyên gia đình An làm gì?', [
    'Chỉ bật bình trước khi tắm khoảng 15 – 20 phút và tắt trước khi sử dụng',
    'Cứ bật suốt cả ngày cho nước luôn nóng',
    'Vừa tắm vừa để bình đang bật',
    'Chỉ tắt bình khi đi ngủ',
  ], 0, 'Bật cả ngày: lãng phí điện, tăng tiền điện, giảm tuổi thọ thiết bị, có nguy cơ rò rỉ điện.\nNên bật trước khi tắm 15 – 20 phút và tắt trước khi dùng.', dc(2, 7)),
  N.mc('khn9', 'Vì sao khi ngửi thấy mùi khí ga rò rỉ, em KHÔNG được bật quạt, bật đèn?', [
    'Vì tia lửa điện có thể làm khí ga bốc cháy, gây nổ',
    'Vì sẽ tốn điện',
    'Vì quạt làm khí ga bay mất mùi',
    'Vì đèn sáng làm khó nhìn chỗ rò rỉ',
  ], 0, 'Bật/tắt công tắc có thể tạo tia lửa điện → khí ga bắt lửa, cháy nổ.', VAR),
  N.tf('khn10', 'Sử dụng than đá, xăng dầu thải ra khói bụi, khí độc gây ô nhiễm môi trường.', true, 'ĐÚNG. Đó là lí do nên thay dần bằng năng lượng sạch.', VAR),
  N.tf('khn11', 'Năng lượng gió và năng lượng mặt trời là năng lượng sạch, ít gây ô nhiễm môi trường.', true, 'ĐÚNG. Mẹo nhớ năng lượng sạch: Trời – Gió – Nước.', VAR),
  N.tf('khn12', 'Có thể dùng tay ướt rút phích cắm điện nếu làm thật nhanh.', false, 'SAI. Nước dẫn điện – tay ướt chạm điện có thể bị điện giật. Lau khô tay trước.', VAR),
  N.mc('khn13', 'Thiết bị nào dưới đây sử dụng năng lượng mặt trời?', [
    'Tấm pin mặt trời trên mái nhà',
    'Máy phát điện chạy bằng dầu',
    'Bếp than tổ ong',
    'Xe máy chạy xăng',
  ], 0, 'Tấm pin mặt trời biến ánh sáng mặt trời thành điện.', VAR),
  N.self('khn14', 'Gia đình bạn An bật bình nóng lạnh suốt cả ngày. Thói quen này có tác hại gì? Em đề xuất việc làm gì?',
    '• Tác hại: lãng phí điện, tăng tiền điện hằng tháng, giảm tuổi thọ thiết bị; có nguy cơ rò rỉ điện, mất an toàn.\n• Đề xuất: chỉ bật bình trước khi tắm khoảng 15 – 20 phút và tắt đi trước khi sử dụng.',
    'Trả lời đủ 2 phần: TÁC HẠI (3 ý) và ĐỀ XUẤT (bật trước 15 – 20 phút, tắt khi dùng).', dc(2, 7)),

  // ===== Chủ đề 3: Thực vật và động vật =====
  S.mc('khs1', 'Hoa thụ phấn nhờ côn trùng thường có đặc điểm gì?', [
    'Màu sắc sặc sỡ, có hương thơm, mật ngọt',
    'Nhỏ, không có màu sắc sặc sỡ, không có hương',
    'Không có cánh hoa và đài hoa',
    'Hạt phấn rất nhẹ, dễ bay xa',
  ], 0, 'Côn trùng bị hấp dẫn bởi màu sặc sỡ, hương thơm, mật ngọt.\nMẹo nhớ: Sặc sỡ – Thơm – Ngọt.', dc(3, 1)),
  S.mc('khs2', 'Loài hoa nào dưới đây thụ phấn nhờ gió?', ['Hoa lúa', 'Hoa hồng', 'Hoa hướng dương', 'Hoa lan'], 0,
    'Hoa thụ phấn nhờ gió: cỏ, lúa, ngô – hoa nhỏ, không sặc sỡ.\nHồng, hướng dương, lan thụ phấn nhờ côn trùng.', dc(3, 1)),
  S.mc('khs3', 'Loài hoa nào dưới đây thụ phấn nhờ côn trùng?', ['Hoa ngô', 'Hoa lúa', 'Hoa cỏ', 'Hoa thược dược'], 3,
    'Thược dược có màu sặc sỡ → thụ phấn nhờ côn trùng.\nNgô, lúa, cỏ thụ phấn nhờ gió.', dc(3, 1)),
  S.input('khs4', 'Chọn từ (nhụy, sinh sản, trứng, nhị, đực và cái, tinh trùng) điền vào chỗ trống:\nHoa là cơ quan … của thực vật có hoa.', 'sinh sản', 'Hoa là cơ quan sinh sản của thực vật có hoa.', dc(3, 2)),
  S.input('khs5', 'Chọn từ (nhụy, sinh sản, trứng, nhị, đực và cái, tinh trùng) điền vào chỗ trống:\nCơ quan sinh dục đực của hoa gọi là …', 'nhị', 'Nhị = cơ quan sinh dục đực; nhụy = cơ quan sinh dục cái.', dc(3, 2)),
  S.input('khs6', 'Chọn từ (nhụy, sinh sản, trứng, nhị, đực và cái, tinh trùng) điền vào chỗ trống:\nCơ quan sinh dục cái của hoa gọi là …', ['nhụy', 'nhuỵ'], 'Nhụy = cơ quan sinh dục cái; nhị = cơ quan sinh dục đực.', dc(3, 2)),
  S.input('khs7', 'Chọn từ (nhụy, sinh sản, trứng, nhị, đực và cái, tinh trùng) điền vào chỗ trống:\nĐa số loài vật chia thành hai giống: …', 'đực và cái', 'Đa số loài vật chia thành hai giống: đực và cái.', dc(3, 2)),
  S.input('khs8', 'Chọn từ (nhụy, sinh sản, trứng, nhị, đực và cái, tinh trùng) điền vào chỗ trống:\nCon đực có cơ quan sinh dục đực tạo ra …', 'tinh trùng', 'Con đực tạo ra tinh trùng; con cái tạo ra trứng.', dc(3, 2)),
  S.input('khs9', 'Chọn từ (nhụy, sinh sản, trứng, nhị, đực và cái, tinh trùng) điền vào chỗ trống:\nCon cái có cơ quan sinh dục cái tạo ra …', 'trứng', 'Con cái tạo ra trứng; con đực tạo ra tinh trùng.', dc(3, 2)),
  S.input('khs10', 'Điền từ còn thiếu:\nHiện tượng đầu nhụy nhận được những hạt phấn của nhị gọi là sự …', 'thụ phấn', 'Đầu nhụy nhận hạt phấn của nhị = sự thụ phấn.', dc(3, 3)),
  S.mc('khs11', 'Trong tự nhiên cũng như trong trồng trọt, một số cây có thể mọc lên từ bộ phận nào của cây mẹ?', [
    'Thân, rễ hoặc lá',
    'Chỉ mọc từ hạt',
    'Hoa và quả',
    'Chỉ mọc từ rễ',
  ], 0, 'Một số cây mọc lên từ thân (mía, sắn), rễ (khoai lang) hoặc lá (cây lá bỏng).\nMẹo nhớ: Thân – Rễ – Lá.', dc(3, 3)),
  S.input('khs12', 'Điền từ còn thiếu:\nNhững loài động vật khác nhau có cách sinh sản khác nhau: có loài đẻ trứng, có loài …', 'đẻ con', 'Có loài đẻ trứng, có loài đẻ con.', dc(3, 3)),
  S.match('khs13', 'Xếp mỗi con vật vào nhóm phù hợp.', [
    ['Cá chép', 'Đẻ trứng'],
    ['Cá heo', 'Đẻ con'],
    ['Cá sấu', 'Đẻ trứng'],
    ['Chim bồ câu', 'Đẻ trứng'],
    ['Dơi', 'Đẻ con'],
    ['Chuột', 'Đẻ con'],
    ['Khỉ', 'Đẻ con'],
    ['Bướm', 'Đẻ trứng'],
  ], 'Đẻ trứng: cá chép, cá sấu, chim bồ câu, bướm.\nĐẻ con: cá heo, dơi, chuột, khỉ.\nMẹo: con nào cho con bú → đẻ con (cá heo, dơi cũng cho con bú!).', dc(3, 4), 1),
  S.mc('khs14', 'Có hai vườn nhãn cùng diện tích, chăm sóc như nhau: một vườn nuôi ong lấy mật, một vườn không nuôi ong. Vườn nào cho năng suất và hiệu quả kinh tế cao hơn?', [
    'Vườn có nuôi ong, vì ong giúp hoa thụ phấn nhiều hơn, tăng tỉ lệ đậu quả và còn thu thêm mật ong',
    'Vườn không nuôi ong, vì ong hút hết mật làm hoa bị héo',
    'Hai vườn như nhau, vì ong không liên quan đến quả',
    'Vườn không nuôi ong, vì đỡ tốn tiền nuôi ong',
  ], 0, 'Ong hút mật giúp hoa thụ phấn nhiều hơn → tăng tỉ lệ đậu quả.\nNgoài nhãn, người nông dân còn thu thêm mật ong.', dc(3, 5)),
  S.match('khs15', 'Xếp mỗi con vật vào nhóm phù hợp.', [
    ['Cá voi', 'Đẻ con'],
    ['Rắn', 'Đẻ trứng'],
    ['Gà', 'Đẻ trứng'],
    ['Mèo', 'Đẻ con'],
    ['Ếch', 'Đẻ trứng'],
    ['Thỏ', 'Đẻ con'],
  ], 'Đẻ con: cá voi, mèo, thỏ (đều cho con bú).\nĐẻ trứng: rắn, gà, ếch.', VAR, 1),
  S.mc('khs16', 'Con vật nào dưới đây đẻ con?', ['Cá heo', 'Cá chép', 'Cá sấu', 'Chim bồ câu'], 0,
    'Cá heo tuy sống dưới nước nhưng đẻ con và cho con bú.\nCá chép, cá sấu, chim bồ câu đẻ trứng.', VAR),
  S.tf('khs17', 'Hoa thụ phấn nhờ gió thường có màu sắc sặc sỡ và hương thơm.', false, 'SAI. Hoa thụ phấn nhờ gió thường nhỏ, không sặc sỡ, không có hương (cỏ, lúa, ngô).', VAR),
  S.tf('khs18', 'Nhị là cơ quan sinh dục đực của hoa.', true, 'ĐÚNG. Nhị = đực, nhụy = cái.', VAR),
  S.self('khs19', 'Nêu cách phân biệt hoa thụ phấn nhờ côn trùng và hoa thụ phấn nhờ gió. Kể tên một vài loài.',
    '• Nhờ côn trùng: màu sắc sặc sỡ, hương thơm, mật ngọt hấp dẫn côn trùng. Ví dụ: hoa lan, huệ, hồng, thược dược, hướng dương.\n• Nhờ gió: không có màu sắc sặc sỡ; cánh hoa, đài hoa nhỏ hoặc không có. Ví dụ: cỏ, lúa, ngô.',
    'Mẹo nhớ: Côn trùng – Sặc sỡ, Thơm, Ngọt · Gió – Nhỏ, Nhạt, Không cánh.', dc(3, 1)),
];

export const KH_QUESTIONS: Question[] = [...QUESTIONS_KH, ...MEMO_QUESTIONS];

const exam = (id: string, title: string, questionIds: string[]): Exam => ({
  id,
  title,
  source: DE_CUONG_SOURCE,
  durationMin: KH_EXAM_MIN,
  questionIds,
  subject: 'kh',
});

export const KH_EXAMS: Exam[] = [
  // Số 1: đúng các câu trong đề cương
  exam('kh-de-cuong-1', 'Đề cương CK1 số 1', ['khc1', 'khc2', 'khc3', 'khc4', 'khc5', 'khc6', 'khc7', 'khc8', 'khc9', 'khc10',
    'khn1', 'khn2', 'khn3', 'khn4', 'khn5', 'khn8', 'khs1', 'khs4', 'khs6', 'khs9', 'khs10', 'khs12', 'khs13', 'khs14']),
  // Số 2: cùng dạng, đổi ví dụ
  exam('kh-de-cuong-2', 'Đề cương CK1 số 2', ['khc16', 'khc11', 'khc12', 'khc13', 'khc14', 'khc15', 'khn9', 'khn6', 'khn7', 'khn10',
    'khn11', 'khn12', 'khn13', 'khs2', 'khs3', 'khs5', 'khs7', 'khs8', 'khs11', 'khs15', 'khs16', 'khs17', 'khs18']),
];
