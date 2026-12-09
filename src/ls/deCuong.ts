/**
 * Thẻ học thuộc – Đề cương ôn tập cuối học kì I môn Lịch sử và Địa lí lớp 5A7 (3 ảnh chụp trong thư mục Lich_su_Dia_Ly).
 * Cùng cú pháp với src/kh/deCuong.ts: từ khoá trong [ ], nhiều cách viết ngăn bằng |, `tip` = mẹo nhớ.
 * Mã thẻ ls<chủ đề>-<số câu> (đề cương đánh số câu lại từ 1 ở mỗi chủ đề).
 * Mã câu sinh tự động: dc-ls<chủ đề>-<số câu>-k<n> (điền từ khoá), dc-ls…-f (tự nhớ).
 * KHÔNG đổi `id` thẻ, KHÔNG chèn từ khoá mới vào giữa thẻ – muốn thêm thì thêm ở CUỐI thẻ.
 */
import type { MemoCard } from '../kh/deCuong';

export const LS_DE_CUONG_SOURCE = 'Đề cương ôn tập CK1 Lịch sử và Địa lí – Lớp 5A7';

export const LS_CARDS: MemoCard[] = [
  // ===== Chủ đề 1: Đất nước và con người Việt Nam =====
  {
    id: 'ls1-1',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 1',
    q: 'Phần đất liền của Việt Nam tiếp giáp với những quốc gia nào?',
    lines: ['Phần đất liền Việt Nam tiếp giáp: [Trung Quốc], [Lào], [Cam-pu-chia|Campuchia|Cam pu chia].'],
    tip: 'Trung – Lào – Cam (Bắc: Trung Quốc · Tây: Lào, Cam-pu-chia)',
  },
  {
    id: 'ls1-2',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 2',
    q: 'Nêu vị trí địa lí và phạm vi lãnh thổ của Việt Nam.',
    lines: [
      'Việt Nam nằm ở khu vực [Đông Nam Á].',
      'Trên đất liền giáp Trung Quốc, Lào, Cam-pu-chia; đồng thời tiếp giáp với [biển].',
      'Lãnh thổ là một khối [thống nhất] và toàn vẹn, gồm: vùng [đất], vùng biển và vùng [trời].',
      'Vùng đất: toàn bộ phần đất liền và các [đảo], quần đảo.',
      'Vùng biển thuộc [Biển Đông].',
      'Vùng trời bao trùm vùng đất và vùng biển.',
    ],
    tip: 'Đông Nam Á · 3 vùng: Đất – Biển – Trời',
  },
  {
    id: 'ls1-3',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 3',
    q: 'Những thông tin đúng về thiên nhiên Việt Nam (đánh dấu ×).',
    lines: [
      '✔ Đồi núi chiếm [3/4] diện tích phần đất liền, chủ yếu là đồi núi [thấp]; đồng bằng chiếm [1/4] diện tích.',
      '✔ Khí hậu nhiệt đới ẩm [gió mùa], lượng mưa lớn; gió và mưa thay đổi theo [mùa].',
      '✔ Nhiều loại [khoáng sản], phần lớn trữ lượng vừa và nhỏ; trữ lượng lớn: than đá, [dầu mỏ], khí tự nhiên, bô-xít, sắt…',
      '✘ "Sông ngòi thưa thớt, rất ít sông lớn" là SAI – nước ta có mạng lưới sông ngòi [dày đặc].',
      '✔ Hai nhóm đất chính: đất [phe-ra-lít|pheralit|feralit|phe ra lít] (vùng đồi núi) và đất [phù sa] (vùng đồng bằng).',
    ],
    tip: '3 núi – 1 đồng · Gió mùa · Sông dày đặc · Phe-ra-lít trên núi, phù sa dưới đồng',
  },
  {
    id: 'ls1-4',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 4',
    q: 'Kể tên hai quần đảo lớn của Việt Nam.',
    lines: ['Hai quần đảo lớn: [Hoàng Sa] và [Trường Sa].'],
    tip: 'Hoàng Sa ở phía bắc, Trường Sa ở phía nam (xem 🗺️ Bản đồ)',
  },
  {
    id: 'ls1-5',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 5',
    q: 'Nhiệm vụ chính của Đội Hoàng Sa là gì?',
    lines: ['Thực thi [chủ quyền], [khai thác] sản vật và [bảo vệ] vùng biển, đảo.'],
    tip: 'Chủ – Khai – Bảo',
  },
  {
    id: 'ls1-6',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 6',
    q: 'Điền từ (khó khăn, 54, Kinh, tài nguyên, nguồn lao động) vào chỗ chấm.',
    lines: [
      'Sự phân bố dân cư chưa hợp lí ở nước ta gây [khó khăn] cho việc khai thác [tài nguyên] và sử dụng [nguồn lao động].',
      'Việt Nam có [54] dân tộc anh em cùng sinh sống; dân tộc [Kinh] có số dân đông nhất.',
    ],
    tip: '54 dân tộc – Kinh đông nhất · Dân cư chưa hợp lí → khó khăn',
  },
  {
    id: 'ls1-7',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 7',
    q: 'Vị trí địa lí và vùng biển rộng lớn mang lại những thuận lợi gì cho sự phát triển kinh tế và đời sống của nhân dân ta?',
    lines: [
      'Nằm ở [Đông Nam Á], có vùng biển rộng → thuận lợi [giao lưu], buôn bán với các nước.',
      'Giao lưu bằng đường [bộ], đường [biển], đường [hàng không].',
      'Phát triển nhiều ngành kinh tế biển: đánh bắt và nuôi trồng [thuỷ sản|thủy sản], [du lịch] biển, giao thông vận tải biển…',
    ],
    tip: 'Giao lưu bằng Bộ – Biển – Bay · Kinh tế biển: Cá – Du lịch – Tàu',
  },
  {
    id: 'ls1-8',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 8',
    q: 'Nêu một số việc làm cụ thể mà học sinh có thể thực hiện để góp phần bảo vệ biển, đảo Việt Nam.',
    lines: [
      '[Tìm hiểu] lịch sử để giới thiệu với bạn bè, người thân về biển, đảo Việt Nam.',
      '[Tuyên truyền] và chung tay giữ gìn [môi trường] biển.',
      '[Trân trọng], biết ơn các chiến sĩ và người dân đang ngày đêm bảo vệ biển, đảo quê hương.',
    ],
    tip: 'Tìm hiểu – Giữ sạch – Biết ơn',
  },
  {
    id: 'ls1-9',
    topicId: 'ls-dat-nuoc',
    label: 'Câu 9',
    q: 'Nêu biện pháp bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai; đề xuất việc làm cụ thể của học sinh tiểu học.',
    lines: [
      'Trồng [rừng] và bảo vệ rừng.',
      'Khai thác [hợp lí], sử dụng tiết kiệm và hiệu quả tài nguyên.',
      'Sử dụng các nguồn năng lượng [tái tạo] (năng lượng mặt trời, gió…).',
      'Xây dựng các công trình [thuỷ lợi|thủy lợi].',
      '[Dự báo] và cảnh báo sớm thiên tai.',
      '[Giáo dục] và rèn luyện kĩ năng bảo vệ tài nguyên thiên nhiên, phòng chống thiên tai.',
      'Học sinh: tiết kiệm [điện], [nước]; trồng và chăm sóc [cây xanh]; tuyên truyền, nhắc nhở người thân, bạn bè bảo vệ môi trường.',
    ],
    tip: 'Rừng – Hợp lí – Tái tạo – Thuỷ lợi – Dự báo – Giáo dục · Em: Tiết kiệm – Trồng cây – Nhắc nhở',
  },

  // ===== Chủ đề 2: Những quốc gia đầu tiên trên lãnh thổ Việt Nam =====
  {
    id: 'ls2-1',
    topicId: 'ls-quoc-gia',
    label: 'Câu 1',
    q: 'Kinh đô Phong Châu của nước Văn Lang thuộc tỉnh nào ngày nay?',
    lines: ['Kinh đô [Phong Châu] của nước Văn Lang thuộc tỉnh [Phú Thọ] ngày nay.'],
    tip: 'Phong Châu – Phú Thọ: hai chữ P',
  },
  {
    id: 'ls2-2',
    topicId: 'ls-quoc-gia',
    label: 'Câu 2',
    q: 'Kể tên một số hoạt động kinh tế có từ thời Văn Lang – Âu Lạc còn đến ngày nay.',
    lines: [
      'Làm ruộng: trồng [lúa], khoai, đỗ, cây ăn quả.',
      'Trồng [dâu], nuôi [tằm], ươm tơ, [dệt] vải.',
      '[Đúc đồng], làm [gốm], đan lát, đóng [thuyền].',
    ],
    tip: 'Lúa – Tằm – Đồng – Gốm – Thuyền',
  },
  {
    id: 'ls2-3',
    topicId: 'ls-quoc-gia',
    label: 'Câu 3',
    q: 'Vương quốc Phù Nam ra đời và tồn tại trong khoảng thời gian nào?',
    lines: ['Từ thế kỉ [I|1] đến thế kỉ [VII|7].'],
    tip: 'Phù Nam: 1 → 7',
  },
  {
    id: 'ls2-4',
    topicId: 'ls-quoc-gia',
    label: 'Câu 4',
    q: 'Đền tháp Chăm-pa có ý nghĩa như thế nào đối với người Chăm?',
    lines: ['Đền tháp Chăm-pa có ý nghĩa quan trọng trong đời sống [tinh thần] của người Chăm.'],
    tip: 'Đền tháp → tinh thần',
  },
  {
    id: 'ls2-5',
    topicId: 'ls-quoc-gia',
    label: 'Câu 5',
    q: 'Vương quốc Chăm-pa ra đời và tồn tại ở khu vực nào của Việt Nam?',
    lines: ['Vương quốc Chăm-pa ra đời và tồn tại ở khu vực [miền Trung] của Việt Nam.'],
    tip: 'Bắc: Văn Lang · Trung: Chăm-pa · Nam: Phù Nam',
  },
  {
    id: 'ls2-6',
    topicId: 'ls-quoc-gia',
    label: 'Câu 6',
    q: 'Nối truyền thuyết / hiện vật (cột A) với ý nghĩa / nội dung liên quan (cột B).',
    lines: [
      '1. Con Rồng cháu Tiên → giải thích [nguồn gốc] và sự ra đời của Nhà nước Văn Lang.',
      '2. Thánh Gióng, Sự tích nỏ thần → phản ánh công cuộc đấu tranh chống [giặc ngoại xâm] bảo vệ đất nước.',
      '3. Lưỡi cày đồng, rìu đồng, trống đồng → hiện vật khảo cổ thuộc nền văn hoá [Đông Sơn].',
      '4. Lẫy nỏ và mũi tên đồng Cổ Loa → vũ khí giúp quân dân Âu Lạc bước đầu đánh bại quân [Triệu Đà].',
    ],
    tip: '1-b · 2-a · 3-d · 4-c — Rồng → ra đời · Gióng → giữ nước · Cày → Đông Sơn · Nỏ → Triệu Đà',
  },

  // ===== Chủ đề 3: Xây dựng và bảo vệ đất nước Việt Nam =====
  {
    id: 'ls3-1',
    topicId: 'ls-dung-nuoc',
    label: 'Câu 1',
    q: 'Kể tên các cuộc khởi nghĩa diễn ra trong thời kì Bắc thuộc.',
    lines: [
      'Khởi nghĩa Hai Bà [Trưng] (năm [40]).',
      'Khởi nghĩa Bà [Triệu] (năm [248]).',
      'Khởi nghĩa [Lý Bí] (năm [542]).',
      'Khởi nghĩa [Phùng Hưng] (đề cương ghi 766 – 779; nhiều sách ghi khoảng năm 776).',
      'Chiến thắng quân Nam Hán trên sông [Bạch Đằng] (năm [938]).',
    ],
    tip: 'Trưng 40 → Triệu 248 → Lý Bí 542 → Phùng Hưng → Bạch Đằng 938',
  },
  {
    id: 'ls3-2',
    topicId: 'ls-dung-nuoc',
    label: 'Câu 2',
    q: 'Bộ luật tiêu biểu được ban hành dưới thời vua Lê Thánh Tông (Triều Hậu Lê) là bộ luật nào?',
    lines: ['Bộ luật [Quốc triều hình luật] (Luật [Hồng Đức]).'],
    tip: 'Lê Thánh Tông → Hồng Đức',
  },
  {
    id: 'ls3-3',
    topicId: 'ls-dung-nuoc',
    label: 'Câu 3',
    q: 'Nêu những đóng góp nổi bật của Lý Công Uẩn, Lý Thường Kiệt và Nguyên phi Ỷ Lan.',
    lines: [
      'Lý Công Uẩn (Lý Thái Tổ): lập ra nhà [Lý], dời đô đến thành [Đại La], mở ra thời kì phát triển mới của đất nước.',
      'Lý Thường Kiệt: chỉ huy cuộc kháng chiến chống quân [Tống] xâm lược giành thắng lợi.',
      'Nguyên phi Ỷ Lan: giúp vua [quản lí] đất nước, quan tâm đến sản xuất [nông nghiệp].',
    ],
    tip: 'Công Uẩn – dời đô · Thường Kiệt – đánh Tống · Ỷ Lan – lo nông nghiệp',
  },
  {
    id: 'ls3-4',
    topicId: 'ls-dung-nuoc',
    label: 'Câu 4',
    q: 'Nêu nội dung và ý nghĩa Chiếu dời đô của vua Lý Thái Tổ.',
    lines: [
      'Nội dung: năm [1010], vua Lý Thái Tổ ban Chiếu dời đô.',
      'Dời đô từ [Hoa Lư] (Ninh Bình) ra thành [Đại La] (Hà Nội) và đổi tên là [Thăng Long].',
      'Ý nghĩa: thể hiện [tầm nhìn] sáng suốt của vua Lý Thái Tổ.',
      'Mở ra thời kì mới của dân tộc, đặt [nền móng] cho sự phát triển lâu dài của đất nước.',
    ],
    tip: '1010: Hoa Lư → Đại La → Thăng Long',
  },
];
