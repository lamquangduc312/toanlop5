/**
 * Môn Tin học lớp 5 – Học kỳ 1.
 * Nguồn: Đề cương ôn tập học kì I môn Tin học lớp 5, TH Đại Kim, năm học 2026–2027 (6 ảnh chụp trong thư mục Tin_hoc):
 * 30 câu lý thuyết (có đáp án) + 4 bài thực hành (tạo thư mục, tìm kiếm trên Internet, tạo cây thư mục, soạn thảo Word).
 *
 * Ghi chú:
 *  - Thẻ học thuộc (tab "🧠 Học thuộc") ở src/th/deCuong.ts – câu sinh tự động mã `dc-th-…`; câu cô tô màu có `focus`.
 *  - Câu có `screen` → bé bấm thẳng vào nút trên màn hình máy tính giả (src/th/screens.ts, components/PcScreen.tsx).
 *  - Bài thực hành Word (chữ đậm / nghiêng / gạch chân, phông, cỡ chữ) luyện ở khung 📝 trong tab Học thuộc (components/WordPractice.tsx).
 *  - Đề thật 40 phút, có phần thực hành trên máy (phụ huynh 16/12/2026) – đề trên web chỉ luyện phần lý thuyết.
 *  - Đáp án đề cương đã kiểm tra lại, không có lỗi. Trang 6 ghi "lưu … Bài thực hành 3" nhưng đề cương chỉ có 2 bài thực hành.
 */
import type { Exam, MCQuestion, Question, Topic, TopicId } from './types';
import type { PcScreenId } from './th/screens';
import { bank } from './tv/bank';
import { TH_DE_CUONG_SOURCE } from './th/deCuong';

export const TH_EXAM_MIN = 40;

const COLORS = {
  sky: { accent: 'bg-sky-100 text-sky-700', bar: 'bg-sky-500', soft: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-600', btn: 'bg-sky-500 border-sky-700 text-white hover:bg-sky-400' },
  teal: { accent: 'bg-teal-100 text-teal-700', bar: 'bg-teal-500', soft: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-600', btn: 'bg-teal-500 border-teal-700 text-white hover:bg-teal-400' },
  amber: { accent: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500', soft: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', btn: 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300' },
  rose: { accent: 'bg-rose-100 text-rose-700', bar: 'bg-rose-500', soft: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', btn: 'bg-rose-500 border-rose-700 text-white hover:bg-rose-400' },
  indigo: { accent: 'bg-indigo-100 text-indigo-700', bar: 'bg-indigo-500', soft: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', btn: 'bg-indigo-500 border-indigo-700 text-white hover:bg-indigo-400' },
};

export const TH_TOPICS: Topic[] = [
  {
    id: 'th-may-tinh',
    subject: 'th',
    name: 'Máy tính và em',
    description: 'Máy tính giúp em làm gì; phần mềm và công dụng; sản phẩm số.',
    tips: ['Máy tính giúp: Học – Chơi – Tìm – Hợp tác – Tạo.', 'Sản phẩm số = làm bằng PHẦN MỀM trên máy tính hoặc điện thoại thông minh.'],
    emoji: '💻',
    ...COLORS.sky,
  },
  {
    id: 'th-tim-kiem',
    subject: 'th',
    name: 'Tìm kiếm và chia sẻ thông tin',
    description: 'Tìm thông tin trên website; chia sẻ tệp; làm việc nhóm.',
    tips: ['2 cách tìm trên website: Duyệt chủ đề · Công cụ tìm kiếm.', 'Chia sẻ: Thư – Mạng – USB.', 'Làm nhóm: Phân công – Trách nhiệm – Giúp đỡ.'],
    emoji: '🔎',
    ...COLORS.teal,
  },
  {
    id: 'th-thu-muc',
    subject: 'th',
    name: 'Cây thư mục',
    description: 'Cây thư mục; tạo thư mục mới; phân loại, tìm kiếm tệp.',
    tips: ['Tạo thư mục: Chuột phải → New → Folder → gõ tên → Enter.', 'Cây hợp lí: Tên – Loại – Xếp – Dọn.', 'Tìm tệp: ô Search.'],
    emoji: '🌳',
    ...COLORS.amber,
  },
  {
    id: 'th-ban-quyen',
    subject: 'th',
    name: 'Bản quyền nội dung thông tin',
    description: 'Dạng thông tin; tác giả; bản quyền; dùng thông tin của người khác.',
    tips: ['Dạng thông tin: Văn bản – Hình ảnh – Âm thanh – Đa phương tiện.', 'Dùng của người khác: Tôn trọng – Xin phép – Ghi nguồn – Không chép.'],
    emoji: '©️',
    ...COLORS.rose,
  },
  {
    id: 'th-soan-thao',
    subject: 'th',
    name: 'Soạn thảo văn bản',
    description: 'Định dạng kí tự; chèn và bố trí hình ảnh; xoá; lưu văn bản.',
    tips: ['Font nằm ở Home. B đậm · I nghiêng · U gạch chân.', 'Chèn ảnh: Insert → Pictures. Bố trí: Layout Options → Square.', 'Lưu: Ctrl + S.'],
    emoji: '📝',
    ...COLORS.indigo,
  },
];

export const TH_LEARNING_PATH: { id: string; title: string; emoji: string; description: string; topics: TopicId[]; subject: 'th' }[] = [
  { id: 'th-1', subject: 'th', title: 'Máy tính và em', emoji: '💻', description: 'Công việc, phần mềm, sản phẩm số.', topics: ['th-may-tinh'] },
  { id: 'th-2', subject: 'th', title: 'Tìm kiếm và chia sẻ', emoji: '🔎', description: 'Website, chia sẻ tệp, làm việc nhóm.', topics: ['th-tim-kiem'] },
  { id: 'th-3', subject: 'th', title: 'Cây thư mục', emoji: '🌳', description: 'Tạo thư mục, sắp xếp, tìm tệp.', topics: ['th-thu-muc'] },
  { id: 'th-4', subject: 'th', title: 'Bản quyền', emoji: '©️', description: 'Tác giả, bản quyền, ghi nguồn.', topics: ['th-ban-quyen'] },
  { id: 'th-5', subject: 'th', title: 'Soạn thảo văn bản', emoji: '📝', description: 'Định dạng chữ, chèn ảnh, lưu.', topics: ['th-soan-thao'] },
];

const M = bank('th-may-tinh');
const K = bank('th-tim-kiem');
const T = bank('th-thu-muc');
const B = bank('th-ban-quyen');
const S = bank('th-soan-thao');
const dc = (cau: number) => `${TH_DE_CUONG_SOURCE} – câu ${cau}`;
const VAR = 'Theo dạng đề cương HK1 Tin học';
/** Gắn màn hình máy tính giả cho câu trắc nghiệm: phương án = tên nút */
const scr = (screen: PcScreenId, q: MCQuestion): MCQuestion => ({ ...q, screen });

const SP = ['Là sản phẩm số', 'Không phải'];
const NK = ['Nên làm', 'Không nên làm'];

const QUESTIONS_TH: Question[] = [
  // ===== Máy tính và em =====
  M.match('thm1', 'Ý nào là công việc máy tính có thể giúp em thực hiện?', [
    ['Học tập', 'Máy tính giúp được'],
    ['Giải trí', 'Máy tính giúp được'],
    ['Tìm kiếm và trao đổi thông tin', 'Máy tính giúp được'],
    ['Ngủ thay em', 'Không phải'],
    ['Tạo ra các sản phẩm số theo ý tưởng của mình', 'Máy tính giúp được'],
    ['Ăn cơm thay em', 'Không phải'],
  ], 'Máy tính giúp em: Học tập – Giải trí – Tìm kiếm, trao đổi thông tin – Hợp tác với bạn bè – Tạo sản phẩm số.', dc(1), 1),
  M.mc('thm2', 'Em dùng máy tính để gọi video cùng các bạn làm bài tập nhóm. Đó là công việc nào?', [
    'Hợp tác với bạn bè', 'Tạo ra sản phẩm số', 'Giải trí', 'Gõ phím nhanh',
  ], 0, 'Cùng các bạn làm bài qua máy tính = hợp tác với bạn bè.', VAR),
  M.match('thm3', 'Nối phần mềm với công dụng của nó.', [
    ['Phần mềm luyện gõ bàn phím', 'Giúp gõ phím nhanh và đúng cách'],
    ['Phần mềm soạn thảo văn bản', 'Giúp soạn thảo văn bản'],
    ['Phần mềm trình chiếu', 'Giúp trình bày, chia sẻ thông tin sinh động'],
    ['Phần mềm dịch thuật', 'Giúp dịch các từ ngữ, câu văn'],
    ['Phần mềm họp trực tuyến', 'Giúp trao đổi, hợp tác với bạn bè'],
  ], 'Gõ phím → nhanh, đúng · Soạn thảo → văn bản · Trình chiếu → trình bày sinh động · Dịch thuật → dịch · Họp trực tuyến → trao đổi, hợp tác.', dc(2), 1),
  M.mc('thm4', 'Bạn Minh muốn dịch câu "Good morning" sang tiếng Việt. Minh nên dùng phần mềm nào?', [
    'Phần mềm dịch thuật', 'Phần mềm luyện gõ bàn phím', 'Phần mềm trình chiếu', 'Phần mềm trò chơi',
  ], 0, 'Phần mềm dịch thuật giúp dịch các từ ngữ, câu văn.', VAR),
  M.mc('thm5', 'Phần mềm trình chiếu giúp em:', [
    'Trình bày, chia sẻ thông tin sinh động', 'Gõ phím nhanh và đúng cách', 'Dịch các từ ngữ, câu văn', 'Giải trí',
  ], 0, 'Phần mềm trình chiếu (ví dụ PowerPoint) giúp trình bày, chia sẻ thông tin sinh động.', dc(2)),
  M.input('thm6', 'Điền từ còn thiếu:\nSản phẩm số là sản phẩm được tạo ra bằng các … trên máy tính hoặc điện thoại thông minh.', 'phần mềm',
    'Sản phẩm số được tạo ra bằng các PHẦN MỀM trên máy tính hoặc điện thoại thông minh.', dc(3)),
  M.match('thm7', 'Cái nào là sản phẩm số?', [
    ['Bài trình chiếu giới thiệu về trường em', SP[0]],
    ['Bức tranh em vẽ bằng bút sáp trên giấy', SP[1]],
    ['Đoạn video quay buổi sinh nhật', SP[0]],
    ['Album ảnh trên máy tính', SP[0]],
    ['Chiếc diều em tự làm bằng tre', SP[1]],
    ['Bản ghi âm bài hát em hát', SP[0]],
  ], 'Sản phẩm số làm bằng phần mềm trên máy tính / điện thoại: văn bản, bài trình chiếu, album ảnh, ghi âm, video, trò chơi.\nTranh vẽ trên giấy, diều tre KHÔNG làm bằng phần mềm.', dc(3), 1),
  M.tf('thm8', 'Bức tranh em vẽ bằng phần mềm Paint trên máy tính là một sản phẩm số.', true,
    'ĐÚNG. Tranh vẽ bằng phần mềm trên máy tính là sản phẩm số.', VAR),
  M.mc('thm9', 'Sử dụng máy tính thành thạo có lợi ích gì?', [
    'Giúp em làm được nhiều việc hơn, nâng cao chất lượng công việc và tạo ra nhiều sản phẩm số',
    'Giúp em không cần học bài nữa',
    'Giúp em chơi trò chơi cả ngày',
    'Giúp máy tính chạy nhanh hơn',
  ], 0, 'Lợi ích: Nhiều việc – Chất lượng – Sản phẩm số.', dc(4)),
  M.tf('thm10', 'Phần mềm luyện gõ bàn phím giúp em gõ phím nhanh và đúng cách.', true, 'ĐÚNG.', dc(2)),

  // ===== Tìm kiếm và chia sẻ thông tin =====
  scr('browser', K.mc('thk1', 'Muốn tìm thông tin bằng cách DUYỆT THEO CHỦ ĐỀ của website, em bấm vào đâu?', [
    'Các chủ đề', 'Ô tìm kiếm', 'Thanh địa chỉ',
  ], 0, 'Duyệt theo chủ đề: bấm vào các mục chủ đề (Tin tức, Học tập, Khoa học…) của website.', dc(5))),
  K.mc('thk2', 'Để tìm kiếm thông tin trên một website, em có thể thực hiện bằng những cách nào?', [
    'Duyệt theo các chủ đề của website và sử dụng công cụ tìm kiếm của website',
    'Chỉ tắt máy rồi bật lại',
    'Chỉ gửi thư điện tử cho bạn',
    'Sao chép tệp vào USB',
  ], 0, '2 cách: ① Duyệt theo chủ đề · ② Sử dụng công cụ tìm kiếm của website.', dc(5)),
  scr('browser', K.mc('thk3', 'Bước 1 tìm kiếm trên website: em nhập địa chỉ trang web vào đâu?', [
    'Thanh địa chỉ', 'Ô tìm kiếm', 'Các chủ đề',
  ], 0, 'Bước 1: khởi động trình duyệt, nhập địa chỉ trang web vào THANH ĐỊA CHỈ rồi nhấn Enter.', dc(6))),
  scr('browser', K.mc('thk4', 'Em nhập từ khoá "bảo vệ môi trường" vào đâu để tìm kiếm trên website?', [
    'Ô tìm kiếm', 'Thanh địa chỉ', 'Các chủ đề', 'Nút Tìm kiếm',
  ], 0, 'Bước 3: nhập từ khoá cần tìm vào Ô TÌM KIẾM, rồi bấm nút Tìm kiếm 🔍.', dc(6))),
  K.order('thk5', 'Sắp xếp các bước tìm kiếm thông tin bằng công cụ tìm kiếm trên website.', [
    'Khởi động trình duyệt, nhập địa chỉ trang web rồi nhấn Enter',
    'Nháy chuột vào nút tìm kiếm',
    'Nhập từ khoá cần tìm vào ô tìm kiếm',
    'Nháy chuột vào nút Tìm kiếm',
    'Chọn kết quả phù hợp để xem thông tin',
  ], 'Địa chỉ → 🔍 → Từ khoá → Tìm → Chọn kết quả.', dc(6), 1),
  K.input('thk6', 'Điền từ còn thiếu:\nBước 1: Khởi động trình duyệt Web, nhập địa chỉ trang web vào thanh địa chỉ rồi nhấn phím …', 'Enter',
    'Nhập địa chỉ xong thì nhấn phím Enter.', dc(6)),
  K.match('thk7', 'Cách nào dùng để chia sẻ thông tin được lưu trên máy tính?', [
    ['Gửi tệp qua thư điện tử', 'Là cách chia sẻ'],
    ['Xoá tệp khỏi máy tính', 'Không phải'],
    ['Gửi tệp qua mạng xã hội', 'Là cách chia sẻ'],
    ['Sao chép tệp vào USB', 'Là cách chia sẻ'],
    ['Đổi tên tệp', 'Không phải'],
  ], '3 cách chia sẻ: Thư điện tử – Mạng xã hội – USB.\nMẹo nhớ: Thư – Mạng – USB.', dc(7), 1),
  K.mc('thk8', 'USB là:', [
    'Thiết bị lưu trữ di động', 'Phần mềm soạn thảo văn bản', 'Một trang web', 'Mạng xã hội',
  ], 0, 'USB là thiết bị lưu trữ di động: sao chép tệp vào USB để mang sang máy khác.', dc(7)),
  K.mc('thk9', 'Bạn Lan muốn gửi bài trình chiếu cho cô giáo đang ở nhà. Cách nào phù hợp?', [
    'Gửi tệp qua thư điện tử', 'Nhập tệp vào ô tìm kiếm', 'Đổi tên tệp', 'Xoá tệp khỏi máy',
  ], 0, 'Gửi tệp qua thư điện tử (email) là một cách chia sẻ thông tin.', VAR),
  K.tf('thk10', 'Sao chép tệp vào USB là một cách chia sẻ thông tin được lưu trên máy tính.', true, 'ĐÚNG. Thư – Mạng – USB.', dc(7)),
  K.mc('thk11', 'Khi làm việc nhóm, việc hợp tác và chia sẻ thông tin có tác dụng gì?', [
    'Giúp các thành viên trao đổi, hỗ trợ lẫn nhau, cùng sử dụng thông tin và hoàn thành công việc chung',
    'Giúp một bạn làm hết mọi việc',
    'Giúp các bạn không cần nói chuyện với nhau',
    'Giúp làm bài chậm hơn',
  ], 0, 'Trao đổi – Hỗ trợ – Cùng dùng thông tin – Hoàn thành việc chung.', dc(8)),
  K.match('thk12', 'Vì sao cần thu thập và tìm kiếm thông tin khi giải quyết vấn đề? Ý nào đúng?', [
    ['Thông tin giúp em có cơ sở để đưa ra quyết định', 'Đúng'],
    ['Có đầy đủ thông tin giúp em giải quyết vấn đề tốt hơn', 'Đúng'],
    ['Thiếu thông tin vẫn luôn giải quyết vấn đề dễ dàng', 'Sai'],
    ['Thiếu thông tin có thể khiến em gặp khó khăn', 'Đúng'],
  ], 'Đủ thông tin → quyết định đúng, làm tốt hơn. Thiếu thông tin → gặp khó khăn.', dc(9), 1),
  K.mc('thk13', 'Nhóm em làm bài trình chiếu về bảo vệ môi trường. Bạn Hà vẽ đẹp, bạn Nam gõ phím nhanh. Nhóm nên làm gì?', [
    'Phân công công việc dựa vào điểm mạnh: Hà vẽ hình, Nam gõ chữ',
    'Để một bạn làm hết',
    'Ai thích làm gì thì làm, không cần bàn',
    'Không làm, chờ cô giao lại',
  ], 0, 'Thảo luận, phân công công việc dựa vào điểm mạnh của mỗi người.', dc(10)),
  K.match('thk14', 'Khi làm việc nhóm, việc nào NÊN làm, việc nào KHÔNG nên làm?', [
    ['Thảo luận, phân công công việc dựa vào điểm mạnh của mỗi người', NK[0]],
    ['Được phân công nhưng bỏ dở, không làm', NK[1]],
    ['Có ý thức và tinh thần trách nhiệm với việc được giao', NK[0]],
    ['Hợp tác và giúp đỡ lẫn nhau', NK[0]],
    ['Chê bai, không giúp bạn khi bạn gặp khó', NK[1]],
  ], 'Làm nhóm hiệu quả: Phân công – Trách nhiệm – Giúp đỡ.', dc(10), 1),
  K.input('thk15', 'Điền từ còn thiếu:\nKhi được phân công, cần có ý thức và tinh thần … .', 'trách nhiệm',
    'Khi được phân công, cần có ý thức và tinh thần TRÁCH NHIỆM.', dc(10)),

  // ===== Cây thư mục =====
  T.mc('tht1', 'Cây thư mục là gì?', [
    'Là cách tổ chức các thư mục và tệp theo cấu trúc phân cấp, giống như hình một cái cây',
    'Là một cái cây trồng trong phòng máy',
    'Là một phần mềm trò chơi',
    'Là cách xoá các tệp trên máy tính',
  ], 0, 'Cây thư mục: thư mục và tệp xếp theo cấu trúc PHÂN CẤP, giống hình một cái cây.', dc(11)),
  scr('tree', T.mc('tht2', 'Trong cây thư mục, thư mục BAI TAP nằm trong thư mục nào? Bấm vào thư mục đó.', [
    'HOC TAP', 'GIAI TRI', 'TAI LIEU', 'AM NHAC',
  ], 0, 'BAI TAP và TAI LIEU là thư mục con của HOC TAP.', 'Đề cương HK1 Tin học – Bài thực hành 3')),
  scr('tree', T.mc('tht3', 'Thư mục nào là thư mục GỐC (to nhất, chứa tất cả các thư mục khác)?', [
    'TIN HOC 5', 'HOC TAP', 'GIAI TRI', 'BAI TAP',
  ], 0, 'TIN HOC 5 là thư mục gốc, chứa HOC TAP và GIAI TRI.', 'Đề cương HK1 Tin học – Bài thực hành 3')),
  scr('tree', T.mc('tht4', 'Em muốn lưu bài hát yêu thích. Nên lưu vào thư mục nào?', [
    'AM NHAC', 'BAI TAP', 'TAI LIEU', 'HINH ANH',
  ], 0, 'Bài hát → thư mục AM NHAC (trong GIAI TRI). Sắp xếp tệp vào thư mục phù hợp.', VAR)),
  T.match('tht5', 'Nối thư mục con với thư mục chứa nó (Bài thực hành 3).', [
    ['BAI TAP', 'HOC TAP'],
    ['TAI LIEU', 'HOC TAP'],
    ['HINH ANH', 'GIAI TRI'],
    ['AM NHAC', 'GIAI TRI'],
    ['HOC TAP', 'TIN HOC 5'],
  ], 'TIN HOC 5 → HOC TAP (BAI TAP, TAI LIEU) và GIAI TRI (HINH ANH, AM NHAC).', 'Đề cương HK1 Tin học – Bài thực hành 3', 1),
  T.mc('tht6', 'Vì sao cần sắp xếp các thư mục và tệp bằng cấu trúc cây hợp lí?', [
    'Giúp việc quản lí, lưu trữ và tìm kiếm thư mục, tệp dễ dàng và tiết kiệm thời gian',
    'Giúp máy tính đẹp hơn',
    'Giúp tệp không bao giờ bị xoá',
    'Giúp máy tính không cần điện',
  ], 0, 'Quản lí – Lưu trữ – Tìm kiếm dễ dàng, tiết kiệm thời gian.', dc(12)),
  T.match('tht7', 'Để tạo cây thư mục hợp lí, việc nào NÊN làm, việc nào KHÔNG nên làm?', [
    ['Đặt tên thư mục và tệp thống nhất, rõ ràng, dễ nhớ', NK[0]],
    ['Đặt tên tệp lung tung như "abc", "123"', NK[1]],
    ['Phân loại các tệp theo nội dung, loại tệp, thời gian hoặc đối tượng', NK[0]],
    ['Để tất cả các tệp lẫn lộn ở một chỗ', NK[1]],
    ['Thường xuyên dọn dẹp và sắp xếp lại thư mục, tệp', NK[0]],
  ], 'Cây hợp lí: Tên – Loại – Xếp – Dọn.', dc(13), 1),
  T.input('tht8', 'Điền từ còn thiếu:\nThường xuyên … và sắp xếp lại thư mục, tệp.', ['dọn dẹp'],
    'Mẹo nhớ: Tên – Loại – Xếp – DỌN.', dc(13)),
  T.match('tht9', 'Nối mỗi cách sắp xếp tệp với ví dụ phù hợp.', [
    ['Theo loại tệp', 'Tệp hình ảnh, video, văn bản'],
    ['Theo thời gian', 'Năm 2026, tháng 12'],
    ['Theo đối tượng', 'Ảnh gia đình, ảnh bạn bè'],
  ], 'Phân loại theo: Loại tệp – Thời gian – Đối tượng.', dc(14), 1),
  scr('explorer', T.mc('tht10', 'Tạo thư mục mới: sau khi nháy chuột phải vào vùng trống, em chọn mục nào ĐẦU TIÊN?', [
    'New', 'View', 'Sort by', 'Refresh',
  ], 0, 'Chuột phải vào vùng trống → New → Folder → gõ tên → Enter.', dc(15))),
  scr('explorer', T.mc('tht11', 'Trong menu New, em chọn mục nào để tạo THƯ MỤC mới?', [
    'Folder', 'Text Document', 'Refresh',
  ], 0, 'Folder = thư mục. (Text Document là tệp văn bản, không phải thư mục.)', dc(15))),
  T.order('tht12', 'Sắp xếp các bước tạo thư mục mới trên máy tính.', [
    'Mở ổ đĩa hoặc thư mục muốn tạo thư mục mới',
    'Nháy chuột phải vào vùng trống',
    'Chọn New → Folder',
    'Nhập tên thư mục rồi nhấn Enter',
  ], 'Mở – Chuột phải – New → Folder – Gõ tên.', dc(15), 1),
  T.mc('tht13', 'Để tạo thư mục mới, em nháy chuột như thế nào vào vùng trống?', [
    'Nháy chuột phải', 'Nháy đúp chuột trái', 'Kéo thả chuột', 'Không cần nháy chuột',
  ], 0, 'Bước 2: nháy chuột PHẢI vào vùng trống để mở menu, rồi chọn New → Folder.', dc(15)),
  scr('explorer', T.mc('tht14', 'Em muốn tìm tệp "Bài thực hành 1" trên máy tính. Em bấm vào đâu?', [
    'Ô Search', 'New', 'Refresh', 'Sort by',
  ], 0, 'Dùng công cụ tìm kiếm (Search) trong phần mềm quản lí tệp để tìm tệp, thư mục theo tên.', dc(16))),
  T.tf('tht15', 'Công cụ tìm kiếm (Search) giúp tìm tệp và thư mục theo tên.', true, 'ĐÚNG.', dc(16)),
  T.input('tht16', 'Bài thực hành 1: Em tạo thư mục mang tên em và tên lớp. Ví dụ của đề cương: Bùi Minh Đức 5A1.\nThư mục phải tạo trong ổ đĩa D hoặc ổ đĩa … ?', 'E',
    'Đề cương: tạo thư mục mang tên em và tên lớp trong ổ đĩa D hoặc E.', 'Đề cương HK1 Tin học – Bài thực hành 1'),

  // ===== Bản quyền nội dung thông tin =====
  B.match('thb1', 'Nội dung thông tin có thể được thể hiện dưới những dạng nào?', [
    ['Văn bản', 'Là một dạng thông tin'],
    ['Hình ảnh', 'Là một dạng thông tin'],
    ['Âm thanh', 'Là một dạng thông tin'],
    ['Đa phương tiện', 'Là một dạng thông tin'],
    ['Cái bàn', 'Không phải'],
  ], '4 dạng: Văn bản – Hình ảnh – Âm thanh – Đa phương tiện.', dc(17), 1),
  B.mc('thb2', 'Một đoạn video có cả hình ảnh, chữ và âm thanh. Đó là thông tin dạng:', [
    'Đa phương tiện', 'Văn bản', 'Âm thanh', 'Hình ảnh',
  ], 0, 'Kết hợp nhiều dạng (chữ + hình + tiếng) = đa phương tiện.', VAR),
  B.mc('thb3', 'Tác giả là ai?', [
    'Cá nhân hoặc tổ chức sở hữu nội dung thông tin do mình sáng tạo ra',
    'Người đọc thông tin trên mạng',
    'Người sao chép thông tin của người khác',
    'Người bán máy tính',
  ], 0, 'Tác giả = người (hoặc tổ chức) SÁNG TẠO ra nội dung và sở hữu nội dung đó.', dc(18)),
  B.mc('thb4', 'Bản quyền nội dung thông tin là gì?', [
    'Là quyền của tác giả cho phép hoặc không cho phép người khác sử dụng nội dung thông tin do mình sáng tạo ra',
    'Là quyền của mọi người được tự ý dùng thông tin trên mạng',
    'Là tên của một phần mềm',
    'Là giá tiền của chiếc máy tính',
  ], 0, 'Bản quyền: TÁC GIẢ quyết định cho phép hay không cho phép người khác sử dụng.', dc(19)),
  B.input('thb5', 'Điền từ còn thiếu:\nPhải ghi rõ tên tác giả khi sử dụng nội dung thông tin của người khác để thể hiện sự … tác giả và bản quyền.', 'tôn trọng',
    'Ghi tên tác giả = TÔN TRỌNG tác giả và tôn trọng bản quyền.', dc(20)),
  B.match('thb6', 'Khi sử dụng bài viết, hình ảnh của người khác, việc nào NÊN làm, việc nào KHÔNG nên làm?', [
    ['Tôn trọng bản quyền nội dung thông tin', NK[0]],
    ['Xin phép tác giả khi cần thiết trước khi sử dụng', NK[0]],
    ['Tự ý sao chép bài văn của bạn rồi ghi tên mình', NK[1]],
    ['Ghi rõ tên tác giả và nguồn thông tin', NK[0]],
    ['Lấy ảnh trên mạng dùng mà không ghi nguồn', NK[1]],
  ], 'Tôn trọng – Xin phép – Ghi nguồn – Không tự chép.', dc(21), 1),
  B.mc('thb7', 'Em dùng một bức ảnh của bạn Mai trong bài trình chiếu. Em cần làm gì?', [
    'Xin phép bạn Mai và ghi rõ tên tác giả là Mai',
    'Dùng luôn, không cần nói với ai',
    'Ghi tên mình là tác giả',
    'Sửa ảnh một chút rồi coi là của mình',
  ], 0, 'Xin phép tác giả khi cần thiết và ghi rõ tên tác giả, nguồn thông tin.', dc(21)),
  B.tf('thb8', 'Thông tin trên Internet thì ai cũng được tự ý sao chép, không cần ghi nguồn.', false,
    'SAI. Không tự ý sao chép khi chưa được phép; phải ghi rõ tên tác giả và nguồn thông tin.', dc(21)),
  B.tf('thb9', 'Khi chép một đoạn thơ cho bài trình chiếu, em ghi rõ tên tác giả bài thơ.', true,
    'ĐÚNG. Ghi rõ tên tác giả để tôn trọng tác giả và bản quyền. (Ví dụ đề cương: "Mầm non – Võ Quảng".)', dc(20)),

  // ===== Soạn thảo văn bản =====
  S.mc('ths1', 'Định dạng kí tự là gì?', [
    'Thay đổi cách trình bày chữ trong văn bản như phông chữ, kiểu chữ, kích thước và màu sắc',
    'Xoá chữ trong văn bản',
    'Lưu văn bản vào máy tính',
    'Chèn hình ảnh vào văn bản',
  ], 0, 'Định dạng kí tự: Phông – Kiểu – Cỡ – Màu.', dc(22)),
  scr('word-home', S.mc('ths2', 'Các lệnh định dạng kí tự nằm ở dải lệnh nào? Bấm vào dải lệnh đó.', [
    'Home', 'Insert', 'File', 'Layout',
  ], 0, 'Các lệnh định dạng kí tự nằm trong nhóm lệnh Font của dải lệnh HOME.', dc(23))),
  S.input('ths3', 'Điền từ còn thiếu:\nCác lệnh định dạng kí tự nằm trong nhóm lệnh … của dải lệnh Home.', 'Font',
    'Nhóm lệnh FONT của dải lệnh Home.', dc(23)),
  S.order('ths4', 'Sắp xếp các bước định dạng kí tự trong văn bản.', [
    'Chọn kí tự hoặc đoạn văn bản cần định dạng',
    'Chọn lệnh định dạng phù hợp trong nhóm Font của dải lệnh Home',
  ], 'Bôi đen (chọn) chữ TRƯỚC – bấm lệnh SAU.', dc(24), 0.5),
  scr('word-home', S.mc('ths5', 'Bấm vào nút làm chữ ĐẬM.', [
    'B (Bold)', 'I (Italic)', 'U (Underline)', 'A (Font Color)',
  ], 0, 'Bold (B): định dạng chữ đậm.', dc(25))),
  scr('word-home', S.mc('ths6', 'Bấm vào nút làm chữ NGHIÊNG.', [
    'I (Italic)', 'B (Bold)', 'U (Underline)', 'A (Font Color)',
  ], 0, 'Italic (I): định dạng chữ nghiêng.', dc(25))),
  scr('word-home', S.mc('ths7', 'Bấm vào nút làm chữ GẠCH CHÂN.', [
    'U (Underline)', 'B (Bold)', 'I (Italic)', 'A (Font Color)',
  ], 0, 'Underline (U): định dạng chữ gạch chân.', dc(25))),
  scr('word-home', S.mc('ths8', 'Bấm vào nút đổi MÀU CHỮ.', [
    'A (Font Color)', 'B (Bold)', 'U (Underline)', 'Cỡ chữ (Font Size)',
  ], 0, 'Font Color (chữ A có gạch màu bên dưới): thay đổi màu chữ.', dc(25))),
  scr('word-home', S.mc('ths9', 'Đề thực hành yêu cầu cỡ chữ 14. Em bấm vào đâu để chọn cỡ chữ?', [
    'Cỡ chữ (Font Size)', 'Phông chữ (Font)', 'B (Bold)', 'Insert',
  ], 0, 'Font Size: thay đổi cỡ chữ (14). Font: thay đổi phông chữ (Times New Roman).', 'Đề cương HK1 Tin học – Bài thực hành 4')),
  scr('word-home', S.mc('ths10', 'Đề thực hành yêu cầu phông chữ Times New Roman. Em bấm vào đâu?', [
    'Phông chữ (Font)', 'Cỡ chữ (Font Size)', 'I (Italic)', 'Layout',
  ], 0, 'Font: thay đổi phông chữ.', 'Đề cương HK1 Tin học – Bài thực hành 4')),
  S.match('ths11', 'Nối lệnh định dạng với tác dụng của nó.', [
    ['Font', 'Thay đổi phông chữ'],
    ['Font Size', 'Thay đổi cỡ chữ'],
    ['Bold (B)', 'Chữ đậm'],
    ['Italic (I)', 'Chữ nghiêng'],
    ['Underline (U)', 'Chữ gạch chân'],
    ['Font Color', 'Thay đổi màu chữ'],
  ], 'B đậm · I nghiêng · U gạch chân · A màu chữ · Font phông chữ · Font Size cỡ chữ.', dc(25), 1.5),
  S.mc('ths12', 'Trong bài "Bốn mùa trong ánh nước", cụm từ "thân thương" được định dạng đậm và nghiêng. Em bấm những nút nào?', [
    'B và I', 'B và U', 'I và U', 'Chỉ U',
  ], 0, 'Đậm = B (Bold), nghiêng = I (Italic) → bấm cả B và I.', 'Đề cương HK1 Tin học – Bài thực hành 4'),
  scr('word-insert', S.mc('ths13', 'Muốn chèn hình ảnh, sau khi đặt con trỏ, em chọn dải lệnh nào?', [
    'Insert', 'Home', 'File', 'Layout',
  ], 0, 'Bước 2: chọn dải lệnh INSERT (chèn).', dc(26))),
  scr('word-insert', S.mc('ths14', 'Trong dải lệnh Insert, em bấm nút nào để chèn hình ảnh từ máy tính?', [
    'Pictures', 'Shapes', 'Table',
  ], 0, 'Bước 3: chọn PICTURES (hình ảnh). Shapes là hình vẽ sẵn, Table là bảng.', dc(26))),
  S.order('ths15', 'Sắp xếp các bước chèn hình ảnh vào văn bản.', [
    'Đặt con trỏ soạn thảo tại vị trí muốn chèn hình ảnh',
    'Chọn dải lệnh Insert',
    'Chọn Pictures',
    'Chọn hình ảnh cần chèn',
    'Chọn Insert',
  ], 'Con trỏ → Insert → Pictures → chọn ảnh → Insert.', dc(26), 1),
  scr('word-insert', S.mc('ths16', 'Sau khi chọn hình ảnh, nút nào xuất hiện bên cạnh hình để thay đổi cách bố trí? Bấm vào nút đó.', [
    'Layout Options', 'Pictures', 'Shapes', 'Insert',
  ], 0, 'Nút Tuỳ chọn bố trí (Layout Options) xuất hiện ngay cạnh hình ảnh.', dc(27))),
  S.input('ths17', 'Điền tên nút (tiếng Anh):\nNút lệnh Tuỳ chọn bố trí xuất hiện bên cạnh hình ảnh có tên là …', ['Layout Options', 'Layout Option'],
    'Layout Options = Tuỳ chọn bố trí.', dc(27)),
  S.mc('ths18', 'Để văn bản dàn xung quanh hình ảnh, trong Layout Options em chọn cách bố trí nào?', [
    'Square', 'In Line with Text', 'Behind Text', 'Pictures',
  ], 0, 'Square – văn bản dàn xung quanh hình ảnh. Sau đó nhấn giữ chuột và kéo ảnh đến vị trí mong muốn.', dc(28)),
  S.order('ths19', 'Sắp xếp các bước thay đổi vị trí hình ảnh trong văn bản.', [
    'Nháy chuột chọn hình ảnh',
    'Nháy chuột vào nút lệnh Layout Options',
    'Chọn cách bố trí Square',
    'Nhấn giữ chuột và kéo hình ảnh đến vị trí mong muốn',
  ], 'Chọn ảnh – Layout Options – Square – Kéo.', dc(28), 1),
  scr('keyboard', S.mc('ths20', 'Con trỏ đang ở giữa "Gươ|m". Muốn xoá chữ "ơ" bên TRÁI con trỏ, em nhấn phím nào?', [
    'Backspace', 'Delete', 'Enter', 'Ctrl',
  ], 0, 'Backspace: xoá kí tự bên TRÁI con trỏ soạn thảo.', dc(29))),
  scr('keyboard', S.mc('ths21', 'Con trỏ đang ở giữa "Gươ|m". Muốn xoá chữ "m" bên PHẢI con trỏ, em nhấn phím nào?', [
    'Delete', 'Backspace', 'Enter', 'S',
  ], 0, 'Delete: xoá kí tự bên PHẢI con trỏ soạn thảo hoặc nội dung đang được chọn.', dc(29))),
  S.match('ths22', 'Nối phím với tác dụng.', [
    ['Backspace', 'Xoá kí tự bên trái con trỏ soạn thảo'],
    ['Delete', 'Xoá kí tự bên phải con trỏ hoặc nội dung đang được chọn'],
  ], 'Backspace ⬅ trái · Delete ➡ phải.', dc(29), 0.5),
  scr('word-file', S.mc('ths23', 'Em đã mở File. Bấm vào lệnh để LƯU văn bản.', [
    'Save', 'Open', 'New', 'Print',
  ], 0, 'File → Save để lưu văn bản (hoặc nhấn Ctrl + S).', dc(30))),
  scr('keyboard', S.mc('ths24', 'Tổ hợp phím lưu văn bản là Ctrl + S. Ngoài phím Ctrl, em nhấn thêm phím nào?', [
    'S', 'Delete', 'Enter', 'Backspace',
  ], 0, 'Ctrl + S (S = Save = lưu).', dc(30))),
  S.order('ths25', 'Sắp xếp các bước lưu văn bản đã soạn thảo.', [
    'Chọn File → Save hoặc nhấn Ctrl + S',
    'Chọn thư mục lưu văn bản',
    'Nhập tên tệp',
    'Chọn Save',
  ], 'Ctrl + S → thư mục → tên tệp → Save.', dc(30), 1),
  S.mc('ths26', 'Bài thực hành 4 yêu cầu lưu văn bản với tên "Bài thực hành 1" vào thư mục đã tạo ở Bài 1. Ở bước "Nhập tên tệp", em gõ gì?', [
    'Bài thực hành 1', 'Bùi Minh Đức 5A1', 'TIN HOC 5', 'Save',
  ], 0, 'Tên TỆP là "Bài thực hành 1"; còn thư mục (mang tên em và lớp) là nơi lưu tệp.', 'Đề cương HK1 Tin học – Bài thực hành 4'),
  S.tf('ths27', 'Muốn chữ đậm, em bấm nút B rồi mới chọn chữ cần định dạng.', false,
    'SAI. Phải CHỌN chữ trước, rồi mới bấm B.', dc(24)),
];

export const TH_QUESTIONS: Question[] = QUESTIONS_TH;

const exam = (id: string, title: string, questionIds: string[]): Exam => ({
  id,
  title,
  source: TH_DE_CUONG_SOURCE,
  durationMin: TH_EXAM_MIN,
  questionIds,
  subject: 'th',
});

export const TH_EXAMS: Exam[] = [
  // Số 1: các câu cô tô màu trong đề cương
  exam('th-de-cuong-1', 'Đề cương HK1 số 1', ['thm7', 'thk1', 'thk2', 'thk7', 'thk13', 'thk14', 'tht7', 'tht10', 'tht11', 'tht12', 'thb6', 'thb7',
    'ths5', 'ths6', 'ths7', 'ths11', 'ths13', 'ths14', 'ths15', 'ths16', 'ths23', 'ths25']),
  // Số 2, 3: phủ cả 30 câu đề cương, đổi tình huống
  exam('th-de-cuong-2', 'Đề cương HK1 số 2', ['thm1', 'thm3', 'thm6', 'thm9', 'thk3', 'thk5', 'thk8', 'thk11', 'thk15', 'tht1', 'tht2', 'tht6', 'tht9', 'tht14',
    'thb1', 'thb3', 'thb5', 'ths1', 'ths2', 'ths8', 'ths18', 'ths20', 'ths21', 'ths24']),
  exam('th-de-cuong-3', 'Đề cương HK1 số 3', ['thm2', 'thm4', 'thm8', 'thk4', 'thk9', 'thk10', 'thk12', 'tht3', 'tht4', 'tht5', 'tht8', 'tht13', 'thb2', 'thb4',
    'thb8', 'ths3', 'ths9', 'ths10', 'ths12', 'ths17', 'ths19', 'ths22', 'ths26', 'ths27']),
];
