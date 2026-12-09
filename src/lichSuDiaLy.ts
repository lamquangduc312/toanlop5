/**
 * Môn Lịch sử và Địa lí lớp 5 – Học kỳ 1.
 * Nguồn: Đề cương ôn tập cuối học kì I môn Lịch sử Địa lí – Lớp 5A7 (3 ảnh chụp trong thư mục Lich_su_Dia_Ly), 19 câu, đã có đáp án.
 *
 * Ghi chú:
 *  - Thẻ học thuộc (tab "🧠 Học thuộc") ở src/ls/deCuong.ts – câu sinh tự động mã `dc-ls…`.
 *  - Chủ đề "🗺️ Bản đồ" (`ls-ban-do`): câu trắc nghiệm có `map` → bé bấm thẳng vào vùng trên bản đồ (src/ls/map.ts, components/VnMap.tsx).
 *    Phương án của câu bản đồ phải đúng tên vùng của lớp bản đồ đó (npm run check kiểm tra).
 *  - Đáp án đề cương đã kiểm tra lại: câu đánh dấu × (a, b, c, e đúng; d sai) và câu nối cột (1-b, 2-a, 3-d, 4-c) đúng.
 *  - Khởi nghĩa Phùng Hưng: đề cương ghi "766 – 779", nhiều sách ghi khoảng năm 776 → KHÔNG hỏi năm của Phùng Hưng (chờ cô giáo xác nhận).
 */
import type { Exam, MCQuestion, Question, Topic, TopicId } from './types';
import type { MapLayer } from './ls/map';
import { bank } from './tv/bank';
import { LS_DE_CUONG_SOURCE } from './ls/deCuong';

export const LS_EXAM_MIN = 35;

const COLORS = {
  amber: { accent: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500', soft: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', btn: 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300' },
  rose: { accent: 'bg-rose-100 text-rose-700', bar: 'bg-rose-500', soft: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', btn: 'bg-rose-500 border-rose-700 text-white hover:bg-rose-400' },
  sky: { accent: 'bg-sky-100 text-sky-700', bar: 'bg-sky-500', soft: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-600', btn: 'bg-sky-500 border-sky-700 text-white hover:bg-sky-400' },
  violet: { accent: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500', soft: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-600', btn: 'bg-violet-500 border-violet-700 text-white hover:bg-violet-400' },
};

export const LS_TOPICS: Topic[] = [
  {
    id: 'ls-dat-nuoc',
    subject: 'ls',
    name: 'Đất nước và con người Việt Nam',
    description: 'Vị trí, lãnh thổ, thiên nhiên, biển đảo, dân cư; bảo vệ tài nguyên và phòng chống thiên tai.',
    tips: [
      'Giáp đất liền: Trung – Lào – Cam. Lãnh thổ 3 vùng: Đất – Biển – Trời.',
      '3 phần núi, 1 phần đồng · Phe-ra-lít trên núi, phù sa dưới đồng · Sông ngòi dày đặc.',
      'Đội Hoàng Sa: Chủ – Khai – Bảo. 54 dân tộc – Kinh đông nhất.',
    ],
    emoji: '🏞️',
    ...COLORS.amber,
  },
  {
    id: 'ls-quoc-gia',
    subject: 'ls',
    name: 'Những quốc gia đầu tiên',
    description: 'Văn Lang – Âu Lạc, Phù Nam, Chăm-pa; truyền thuyết và hiện vật.',
    tips: [
      'Bắc: Văn Lang · Trung: Chăm-pa · Nam: Phù Nam.',
      'Phong Châu – Phú Thọ (hai chữ P). Phù Nam: thế kỉ I → VII.',
      'Rồng → ra đời · Gióng → giữ nước · Cày → Đông Sơn · Nỏ → Triệu Đà.',
    ],
    emoji: '🏺',
    ...COLORS.rose,
  },
  {
    id: 'ls-dung-nuoc',
    subject: 'ls',
    name: 'Xây dựng và bảo vệ đất nước',
    description: 'Khởi nghĩa thời Bắc thuộc, nhà Lý và Chiếu dời đô, Luật Hồng Đức.',
    tips: [
      'Trưng 40 → Triệu 248 → Lý Bí 542 → Phùng Hưng → Bạch Đằng 938.',
      '1010: Hoa Lư → Đại La → Thăng Long.',
      'Thường Kiệt – đánh Tống · Ỷ Lan – lo nông nghiệp · Lê Thánh Tông – Hồng Đức.',
    ],
    emoji: '⚔️',
    ...COLORS.sky,
  },
  {
    id: 'ls-ban-do',
    subject: 'ls',
    name: 'Bản đồ',
    description: 'Bấm vào bản đồ: nước láng giềng, biển đảo, vùng của các quốc gia đầu tiên, kinh đô.',
    tips: ['Trung Quốc ở trên, Lào và Cam-pu-chia bên trái, Biển Đông bên phải.', 'Hoàng Sa phía bắc, Trường Sa phía nam.'],
    emoji: '🗺️',
    ...COLORS.violet,
  },
];

export const LS_LEARNING_PATH: { id: string; title: string; emoji: string; description: string; topics: TopicId[]; subject: 'ls' }[] = [
  { id: 'ls-1', subject: 'ls', title: 'Đất nước và con người', emoji: '🏞️', description: 'Vị trí, thiên nhiên, biển đảo, dân cư.', topics: ['ls-dat-nuoc'] },
  { id: 'ls-2', subject: 'ls', title: 'Những quốc gia đầu tiên', emoji: '🏺', description: 'Văn Lang – Âu Lạc, Phù Nam, Chăm-pa.', topics: ['ls-quoc-gia'] },
  { id: 'ls-3', subject: 'ls', title: 'Xây dựng và bảo vệ đất nước', emoji: '⚔️', description: 'Bắc thuộc, nhà Lý, Lê Thánh Tông.', topics: ['ls-dung-nuoc'] },
  { id: 'ls-4', subject: 'ls', title: 'Bản đồ', emoji: '🗺️', description: 'Bấm vào bản đồ.', topics: ['ls-ban-do'] },
];

const D = bank('ls-dat-nuoc');
const Q = bank('ls-quoc-gia');
const X = bank('ls-dung-nuoc');
const B = bank('ls-ban-do');
const dc = (chuDe: number, cau: number) => `${LS_DE_CUONG_SOURCE} – chủ đề ${chuDe} câu ${cau}`;
const VAR = 'Theo dạng đề cương CK1 Lịch sử và Địa lí';
const MAP = 'Bản đồ – theo đề cương CK1 Lịch sử và Địa lí';
/** Câu bản đồ: bé bấm vào vùng trên bản đồ (phương án = tên vùng) */
const map = (layer: MapLayer, q: MCQuestion): MCQuestion => ({ ...q, map: layer });

const NUOC = ['Trung Quốc', 'Lào', 'Cam-pu-chia', 'Thái Lan'];
const DAO = ['Hoàng Sa', 'Trường Sa', 'Phú Quốc', 'Côn Đảo'];
const XUA = ['Văn Lang – Âu Lạc', 'Chăm-pa', 'Phù Nam'];
const KINH_DO = ['Phong Châu (Phú Thọ)', 'Hoa Lư (Ninh Bình)', 'Thăng Long (Hà Nội)', 'Sông Bạch Đằng'];

const NK = ['Nên làm', 'Không nên làm'];
const TL = ['Là thuận lợi', 'Không phải'];
const BP = ['Là biện pháp đúng', 'Không phải'];
const KT = ['Có từ thời Văn Lang – Âu Lạc', 'Không phải'];
const YN = ['Là ý nghĩa', 'Không phải'];

const QUESTIONS_LS: Question[] = [
  // ===== Chủ đề 1: Đất nước và con người Việt Nam =====
  D.mc('lsd1', 'Phần đất liền của Việt Nam tiếp giáp với những quốc gia nào?', [
    'Trung Quốc, Lào, Cam-pu-chia',
    'Trung Quốc, Lào, Thái Lan',
    'Lào, Cam-pu-chia, Thái Lan',
    'Trung Quốc, Thái Lan, Cam-pu-chia',
  ], 0, 'Phần đất liền nước ta giáp 3 nước: Trung Quốc (phía bắc), Lào và Cam-pu-chia (phía tây).\nThái Lan KHÔNG giáp đất liền nước ta.\nMẹo nhớ: Trung – Lào – Cam.', dc(1, 1)),
  D.mc('lsd2', 'Việt Nam nằm ở khu vực nào?', ['Đông Nam Á', 'Đông Á', 'Nam Á', 'Tây Á'], 0,
    'Việt Nam nằm ở khu vực Đông Nam Á.', dc(1, 2)),
  D.match('lsd3', 'Nối mỗi vùng của lãnh thổ Việt Nam với nội dung phù hợp.', [
    ['Vùng đất', 'Phần đất liền và các đảo, quần đảo'],
    ['Vùng biển', 'Thuộc Biển Đông'],
    ['Vùng trời', 'Bao trùm vùng đất và vùng biển'],
  ], 'Lãnh thổ Việt Nam là một khối thống nhất và toàn vẹn gồm 3 vùng: Đất – Biển – Trời.', dc(1, 2), 1),
  D.input('lsd4', 'Lãnh thổ Việt Nam gồm: vùng đất, vùng biển và vùng ……', ['trời', 'vùng trời'],
    '3 vùng: Đất – Biển – Trời. Vùng trời bao trùm vùng đất và vùng biển.', dc(1, 2)),
  D.tf('lsd5', 'Đồi núi chiếm 3/4 diện tích phần đất liền, chủ yếu là đồi núi thấp.', true,
    'ĐÚNG. Đồi núi chiếm 3/4, đồng bằng chiếm 1/4 diện tích phần đất liền.', dc(1, 3)),
  D.tf('lsd6', 'Việt Nam có khí hậu nhiệt đới ẩm gió mùa, lượng mưa lớn; gió và mưa thay đổi theo mùa.', true,
    'ĐÚNG.', dc(1, 3)),
  D.tf('lsd7', 'Nước ta có mạng lưới sông ngòi thưa thớt, rất ít sông lớn.', false,
    'SAI. Nước ta có mạng lưới sông ngòi DÀY ĐẶC (đây là ý d – ý duy nhất không đánh dấu × trong đề cương).', dc(1, 3)),
  D.tf('lsd8', 'Nước ta có nhiều loại khoáng sản nhưng phần lớn có trữ lượng vừa và nhỏ.', true,
    'ĐÚNG. Một số khoáng sản có trữ lượng lớn: than đá, dầu mỏ, khí tự nhiên, bô-xít, sắt…', dc(1, 3)),
  D.tf('lsd9', 'Nước ta có hai nhóm đất chính là đất phe-ra-lít (ở vùng đồi núi) và đất phù sa (ở vùng đồng bằng).', true,
    'ĐÚNG. Mẹo nhớ: phe-ra-lít trên núi, phù sa dưới đồng.', dc(1, 3)),
  D.tf('lsd10', 'Đồng bằng chiếm 3/4 diện tích phần đất liền nước ta.', false,
    'SAI. ĐỒI NÚI chiếm 3/4, đồng bằng chỉ chiếm 1/4.\nMẹo nhớ: 3 phần núi, 1 phần đồng.', dc(1, 3)),
  D.match('lsd11', 'Nối cho đúng.', [
    ['Đồi núi', 'Chiếm 3/4 diện tích phần đất liền'],
    ['Đồng bằng', 'Chiếm 1/4 diện tích phần đất liền'],
    ['Đất phe-ra-lít', 'Có ở vùng đồi núi'],
    ['Đất phù sa', 'Có ở vùng đồng bằng'],
  ], '3 phần núi, 1 phần đồng · Phe-ra-lít trên núi, phù sa dưới đồng.', dc(1, 3), 1),
  D.mc('lsd12', 'Những khoáng sản nào ở nước ta có trữ lượng lớn?', [
    'Than đá, dầu mỏ, khí tự nhiên, bô-xít, sắt',
    'Vàng, bạc, kim cương',
    'Kim cương, muối mỏ',
    'Chỉ có than đá',
  ], 0, 'Khoáng sản có trữ lượng lớn: than đá, dầu mỏ, khí tự nhiên, bô-xít, sắt…', dc(1, 3)),
  D.mc('lsd13', 'Hai quần đảo lớn của Việt Nam là:', ['Hoàng Sa và Trường Sa', 'Côn Đảo và Phú Quốc', 'Cát Bà và Cô Tô', 'Lý Sơn và Phú Quý'], 0,
    'Hai quần đảo lớn: Hoàng Sa và Trường Sa.', dc(1, 4)),
  D.mc('lsd14', 'Nhiệm vụ chính của Đội Hoàng Sa là gì?', [
    'Thực thi chủ quyền, khai thác sản vật và bảo vệ vùng biển, đảo',
    'Chỉ đánh bắt cá để bán',
    'Xây nhà cửa trên đảo',
    'Đi buôn bán với nước ngoài',
  ], 0, 'Đội Hoàng Sa: thực thi chủ quyền, khai thác sản vật, bảo vệ vùng biển, đảo.\nMẹo nhớ: Chủ – Khai – Bảo.', dc(1, 5)),
  D.input('lsd15', 'Việt Nam có …… dân tộc anh em cùng sinh sống.', '54', 'Việt Nam có 54 dân tộc anh em.', dc(1, 6)),
  D.mc('lsd16', 'Dân tộc nào có số dân đông nhất nước ta?', ['Kinh', 'Tày', 'Thái', 'Mường'], 0,
    'Dân tộc Kinh có số dân đông nhất. Mẹo nhớ: 54 dân tộc – Kinh đông nhất.', dc(1, 6)),
  D.input('lsd17', 'Sự phân bố dân cư chưa hợp lí ở nước ta gây …… cho việc khai thác tài nguyên và sử dụng nguồn lao động.', 'khó khăn',
    'Phân bố dân cư chưa hợp lí gây KHÓ KHĂN cho việc khai thác tài nguyên và sử dụng nguồn lao động.', dc(1, 6)),
  D.match('lsd18', 'Vị trí địa lí và vùng biển rộng lớn mang lại thuận lợi gì? Ý nào là THUẬN LỢI?', [
    ['Giao lưu, buôn bán với các nước bằng đường bộ, đường biển, đường hàng không', TL[0]],
    ['Đánh bắt và nuôi trồng thuỷ sản', TL[0]],
    ['Gây ra nhiều bão, lũ', TL[1]],
    ['Phát triển du lịch biển', TL[0]],
    ['Giao thông vận tải biển', TL[0]],
  ], 'Thuận lợi: giao lưu bằng Bộ – Biển – Bay; kinh tế biển: Cá – Du lịch – Tàu.\nBão, lũ là khó khăn (thiên tai), không phải thuận lợi.', dc(1, 7), 1),
  D.mc('lsd19', 'Ngành kinh tế nào phát triển nhờ vùng biển rộng lớn?', [
    'Đánh bắt và nuôi trồng thuỷ sản, du lịch biển, giao thông vận tải biển',
    'Trồng lúa nước',
    'Khai thác than đá ở vùng núi',
    'Trồng cà phê, chè',
  ], 0, 'Kinh tế biển: Cá – Du lịch – Tàu (thuỷ sản, du lịch biển, giao thông vận tải biển).', VAR),
  D.match('lsd20', 'Việc nào NÊN làm, việc nào KHÔNG nên làm để bảo vệ biển, đảo Việt Nam?', [
    ['Tìm hiểu lịch sử biển, đảo để giới thiệu với bạn bè, người thân', NK[0]],
    ['Vứt rác, túi ni-lông xuống biển khi đi du lịch', NK[1]],
    ['Tuyên truyền, chung tay giữ gìn môi trường biển', NK[0]],
    ['Viết thư, vẽ tranh gửi các chiến sĩ đang bảo vệ biển, đảo', NK[0]],
    ['Bẻ san hô mang về làm kỉ niệm', NK[1]],
  ], 'Việc làm của học sinh: Tìm hiểu – Giữ sạch – Biết ơn.', dc(1, 8), 1),
  D.match('lsd21', 'Ý nào là BIỆN PHÁP bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai?', [
    ['Trồng rừng và bảo vệ rừng', BP[0]],
    ['Chặt phá rừng để lấy gỗ', BP[1]],
    ['Sử dụng năng lượng tái tạo (mặt trời, gió)', BP[0]],
    ['Xây dựng các công trình thuỷ lợi', BP[0]],
    ['Dự báo và cảnh báo sớm thiên tai', BP[0]],
    ['Khai thác khoáng sản càng nhiều càng tốt', BP[1]],
  ], 'Biện pháp: Rừng – Hợp lí – Tái tạo – Thuỷ lợi – Dự báo – Giáo dục.\nKhai thác phải HỢP LÍ, tiết kiệm – không phải càng nhiều càng tốt.', dc(1, 9), 1.5),
  D.mc('lsd22', 'Việc làm nào của học sinh tiểu học góp phần bảo vệ tài nguyên và phòng, chống thiên tai?', [
    'Tiết kiệm điện, nước; trồng và chăm sóc cây xanh',
    'Để vòi nước chảy khi đánh răng',
    'Bật đèn cả ngày cho sáng nhà',
    'Bẻ cành cây trong sân trường',
  ], 0, 'Học sinh: tiết kiệm điện, nước – trồng, chăm sóc cây xanh – tuyên truyền, nhắc nhở mọi người.', dc(1, 9)),
  D.mc('lsd23', 'Nguồn năng lượng nào là năng lượng tái tạo?', ['Năng lượng mặt trời, gió', 'Than đá', 'Dầu mỏ', 'Khí tự nhiên'], 0,
    'Năng lượng tái tạo: mặt trời, gió… (dùng mãi không hết). Than đá, dầu mỏ, khí tự nhiên sẽ cạn dần.', dc(1, 9)),

  // ===== Chủ đề 2: Những quốc gia đầu tiên trên lãnh thổ Việt Nam =====
  Q.mc('lsq1', 'Kinh đô Phong Châu của nước Văn Lang thuộc tỉnh nào ngày nay?', ['Phú Thọ', 'Ninh Bình', 'Hà Nội', 'Thanh Hoá'], 0,
    'Phong Châu thuộc tỉnh Phú Thọ. Mẹo nhớ: Phong Châu – Phú Thọ, hai chữ P.', dc(2, 1)),
  Q.mc('lsq2', 'Kinh đô của nước Văn Lang là:', ['Phong Châu', 'Cổ Loa', 'Hoa Lư', 'Thăng Long'], 0,
    'Văn Lang đóng đô ở Phong Châu (Phú Thọ).\nCổ Loa là kinh đô nước Âu Lạc; Hoa Lư, Thăng Long là kinh đô các triều đại sau này.', dc(2, 1)),
  Q.match('lsq3', 'Hoạt động kinh tế nào có từ thời Văn Lang – Âu Lạc và còn đến ngày nay?', [
    ['Trồng lúa, khoai, đỗ, cây ăn quả', KT[0]],
    ['Trồng dâu, nuôi tằm, ươm tơ, dệt vải', KT[0]],
    ['Đúc đồng, làm gốm', KT[0]],
    ['Sản xuất ô tô, xe máy', KT[1]],
    ['Đan lát, đóng thuyền', KT[0]],
  ], 'Mẹo nhớ: Lúa – Tằm – Đồng – Gốm – Thuyền.\nÔ tô, xe máy là sản phẩm của thời hiện đại.', dc(2, 2), 1),
  Q.mc('lsq4', 'Vương quốc Phù Nam ra đời và tồn tại trong khoảng thời gian nào?', [
    'Từ thế kỉ I đến thế kỉ VII',
    'Từ thế kỉ VII đến thế kỉ XV',
    'Từ năm 40 đến năm 248',
    'Từ thế kỉ X đến thế kỉ XII',
  ], 0, 'Phù Nam: từ thế kỉ I đến thế kỉ VII. Mẹo nhớ: Phù Nam 1 → 7.', dc(2, 3)),
  Q.mc('lsq5', 'Vương quốc Chăm-pa ra đời và tồn tại ở khu vực nào của Việt Nam?', ['Miền Trung', 'Miền Bắc', 'Nam Bộ', 'Tây Bắc'], 0,
    'Chăm-pa ở miền Trung. Mẹo nhớ: Bắc – Văn Lang · Trung – Chăm-pa · Nam – Phù Nam.', dc(2, 5)),
  Q.mc('lsq6', 'Vương quốc Phù Nam hình thành ở vùng nào của nước ta ngày nay?', ['Nam Bộ', 'Miền Trung', 'Bắc Bộ', 'Tây Bắc'], 0,
    'Phù Nam ở vùng Nam Bộ. Mẹo nhớ: Bắc – Văn Lang · Trung – Chăm-pa · Nam – Phù Nam.', VAR),
  Q.mc('lsq7', 'Nước Văn Lang hình thành ở khu vực nào?', ['Bắc Bộ và Bắc Trung Bộ', 'Nam Bộ', 'Tây Nguyên', 'Nam Trung Bộ'], 0,
    'Văn Lang ở khu vực Bắc Bộ và Bắc Trung Bộ. Mẹo nhớ: Bắc – Văn Lang.', VAR),
  Q.mc('lsq8', 'Đền tháp Chăm-pa có ý nghĩa như thế nào đối với người Chăm?', [
    'Quan trọng trong đời sống tinh thần của người Chăm',
    'Là nơi để buôn bán',
    'Là cung điện để vua ở',
    'Là kho chứa lúa gạo',
  ], 0, 'Đền tháp Chăm-pa có ý nghĩa quan trọng trong đời sống TINH THẦN của người Chăm.', dc(2, 4)),
  Q.match('lsq9', 'Nối mỗi truyền thuyết / hiện vật với ý nghĩa phù hợp.', [
    ['Truyền thuyết Con Rồng cháu Tiên', 'Giải thích nguồn gốc và sự ra đời của Nhà nước Văn Lang'],
    ['Truyền thuyết Thánh Gióng, Sự tích nỏ thần', 'Phản ánh công cuộc đấu tranh chống giặc ngoại xâm bảo vệ đất nước'],
    ['Lưỡi cày đồng, rìu đồng, trống đồng', 'Hiện vật khảo cổ thuộc nền văn hoá Đông Sơn'],
    ['Lẫy nỏ và mũi tên đồng Cổ Loa', 'Vũ khí lợi hại giúp quân dân Âu Lạc bước đầu đánh bại quân Triệu Đà'],
  ], 'Đáp án đề cương: 1-b, 2-a, 3-d, 4-c.\nMẹo nhớ: Rồng → ra đời · Gióng → giữ nước · Cày → Đông Sơn · Nỏ → Triệu Đà.', dc(2, 6), 2),
  Q.mc('lsq10', 'Lưỡi cày đồng, rìu đồng, trống đồng là hiện vật khảo cổ thuộc nền văn hoá nào?', ['Đông Sơn', 'Óc Eo', 'Sa Huỳnh', 'Chăm-pa'], 0,
    'Văn hoá Đông Sơn (thời Văn Lang – Âu Lạc). Mẹo nhớ: Cày → Đông Sơn.', dc(2, 6)),
  Q.mc('lsq11', 'Vũ khí lợi hại giúp quân dân Âu Lạc bước đầu đánh bại quân Triệu Đà là:', [
    'Lẫy nỏ và mũi tên đồng Cổ Loa',
    'Trống đồng',
    'Voi chiến',
    'Cọc gỗ cắm dưới sông',
  ], 0, 'Lẫy nỏ và mũi tên đồng Cổ Loa. Mẹo nhớ: Nỏ → Triệu Đà.', dc(2, 6)),
  Q.mc('lsq12', 'Truyền thuyết nào giải thích nguồn gốc và sự ra đời của Nhà nước Văn Lang?', [
    'Con Rồng cháu Tiên',
    'Thánh Gióng',
    'Sự tích nỏ thần',
    'Sơn Tinh, Thuỷ Tinh',
  ], 0, 'Con Rồng cháu Tiên. Mẹo nhớ: Rồng → ra đời.\nThánh Gióng, Sự tích nỏ thần phản ánh việc chống giặc ngoại xâm.', dc(2, 6)),
  Q.tf('lsq13', 'Truyền thuyết Thánh Gióng phản ánh công cuộc đấu tranh chống giặc ngoại xâm bảo vệ đất nước.', true,
    'ĐÚNG. Mẹo nhớ: Gióng → giữ nước.', dc(2, 6)),
  Q.match('lsq14', 'Nối mỗi quốc gia cổ với khu vực của nó trên lãnh thổ Việt Nam ngày nay.', [
    ['Văn Lang – Âu Lạc', 'Bắc Bộ và Bắc Trung Bộ'],
    ['Chăm-pa', 'Miền Trung'],
    ['Phù Nam', 'Nam Bộ'],
  ], 'Bắc – Văn Lang · Trung – Chăm-pa · Nam – Phù Nam.', VAR, 1),
  Q.tf('lsq15', 'Vương quốc Phù Nam tồn tại từ thế kỉ I đến thế kỉ VII.', true, 'ĐÚNG. Mẹo nhớ: Phù Nam 1 → 7.', dc(2, 3)),

  // ===== Chủ đề 3: Xây dựng và bảo vệ đất nước Việt Nam =====
  X.order('lsx1', 'Sắp xếp các sự kiện thời Bắc thuộc theo thứ tự thời gian (sớm nhất lên đầu).', [
    'Khởi nghĩa Hai Bà Trưng',
    'Khởi nghĩa Bà Triệu',
    'Khởi nghĩa Lý Bí',
    'Khởi nghĩa Phùng Hưng',
    'Chiến thắng Bạch Đằng',
  ], 'Trưng (năm 40) → Triệu (248) → Lý Bí (542) → Phùng Hưng → Bạch Đằng (938).', dc(3, 1), 1),
  X.match('lsx2', 'Nối mỗi sự kiện với năm diễn ra.', [
    ['Khởi nghĩa Hai Bà Trưng', 'Năm 40'],
    ['Khởi nghĩa Bà Triệu', 'Năm 248'],
    ['Khởi nghĩa Lý Bí', 'Năm 542'],
    ['Chiến thắng quân Nam Hán trên sông Bạch Đằng', 'Năm 938'],
  ], 'Trưng 40 → Triệu 248 → Lý Bí 542 → Bạch Đằng 938.', dc(3, 1), 1),
  X.input('lsx3', 'Khởi nghĩa Hai Bà Trưng diễn ra vào năm ……', '40', 'Năm 40. Mẹo nhớ: Trưng 40.', dc(3, 1)),
  X.input('lsx4', 'Chiến thắng quân Nam Hán trên sông Bạch Đằng diễn ra vào năm ……', '938', 'Năm 938.', dc(3, 1)),
  X.mc('lsx5', 'Cuộc khởi nghĩa nào diễn ra vào năm 248?', ['Khởi nghĩa Bà Triệu', 'Khởi nghĩa Hai Bà Trưng', 'Khởi nghĩa Lý Bí', 'Khởi nghĩa Phùng Hưng'], 0,
    'Năm 248: khởi nghĩa Bà Triệu. Mẹo nhớ: Trưng 40 → Triệu 248.', dc(3, 1)),
  X.mc('lsx6', 'Năm 938, quân ta đánh tan quân nào trên sông Bạch Đằng?', ['Quân Nam Hán', 'Quân Tống', 'Quân Triệu Đà', 'Quân Mông Cổ'], 0,
    'Năm 938, chiến thắng quân Nam Hán trên sông Bạch Đằng.', dc(3, 1)),
  X.tf('lsx7', 'Khởi nghĩa Lý Bí diễn ra vào năm 542.', true, 'ĐÚNG. Trưng 40 → Triệu 248 → Lý Bí 542.', dc(3, 1)),
  X.mc('lsx8', 'Bộ luật tiêu biểu được ban hành dưới thời vua Lê Thánh Tông là:', [
    'Quốc triều hình luật (Luật Hồng Đức)',
    'Hình thư',
    'Hoàng Việt luật lệ (Luật Gia Long)',
    'Luật Giao thông',
  ], 0, 'Quốc triều hình luật, còn gọi là Luật Hồng Đức. Mẹo nhớ: Lê Thánh Tông → Hồng Đức.', dc(3, 2)),
  X.input('lsx9', 'Bộ luật Quốc triều hình luật thời vua Lê Thánh Tông còn được gọi là Luật ……', ['Hồng Đức'],
    'Luật Hồng Đức. Mẹo nhớ: Lê Thánh Tông → Hồng Đức.', dc(3, 2)),
  X.match('lsx10', 'Nối mỗi nhân vật với đóng góp nổi bật.', [
    ['Lý Công Uẩn (Lý Thái Tổ)', 'Lập ra nhà Lý, dời đô ra thành Đại La'],
    ['Lý Thường Kiệt', 'Chỉ huy kháng chiến chống quân Tống thắng lợi'],
    ['Nguyên phi Ỷ Lan', 'Giúp vua quản lí đất nước, quan tâm sản xuất nông nghiệp'],
    ['Vua Lê Thánh Tông', 'Ban hành Bộ luật Hồng Đức'],
  ], 'Công Uẩn – dời đô · Thường Kiệt – đánh Tống · Ỷ Lan – lo nông nghiệp · Lê Thánh Tông – Hồng Đức.', dc(3, 3), 1),
  X.mc('lsx11', 'Ai chỉ huy cuộc kháng chiến chống quân Tống xâm lược giành thắng lợi?', ['Lý Thường Kiệt', 'Lý Công Uẩn', 'Lê Thánh Tông', 'Lý Bí'], 0,
    'Lý Thường Kiệt. Mẹo nhớ: Thường Kiệt – đánh Tống.', dc(3, 3)),
  X.mc('lsx12', 'Ai đã giúp vua quản lí đất nước, quan tâm đến sản xuất nông nghiệp?', ['Nguyên phi Ỷ Lan', 'Bà Triệu', 'Hai Bà Trưng', 'Lý Thường Kiệt'], 0,
    'Nguyên phi Ỷ Lan. Mẹo nhớ: Ỷ Lan – lo nông nghiệp.', dc(3, 3)),
  X.input('lsx13', 'Vua Lý Thái Tổ ban Chiếu dời đô vào năm ……', '1010', 'Năm 1010.', dc(3, 4)),
  X.order('lsx14', 'Sắp xếp theo đúng thứ tự việc dời đô của vua Lý Thái Tổ.', [
    'Rời kinh đô cũ Hoa Lư (Ninh Bình)',
    'Dời ra thành Đại La (Hà Nội)',
    'Đổi tên thành Thăng Long',
  ], 'Mẹo nhớ: 1010: Hoa Lư → Đại La → Thăng Long.', dc(3, 4)),
  X.mc('lsx15', 'Năm 1010, vua Lý Thái Tổ dời đô:', ['Từ Hoa Lư ra Đại La', 'Từ Đại La về Hoa Lư', 'Từ Phong Châu ra Cổ Loa', 'Từ Cổ Loa về Hoa Lư'], 0,
    'Từ Hoa Lư (Ninh Bình) ra Đại La (Hà Nội), đổi tên là Thăng Long.', dc(3, 4)),
  X.mc('lsx16', 'Sau khi dời đô, thành Đại La được đổi tên là:', ['Thăng Long', 'Hoa Lư', 'Cổ Loa', 'Phong Châu'], 0,
    'Đại La → Thăng Long (Hà Nội ngày nay).', dc(3, 4)),
  X.match('lsx17', 'Ý nào là Ý NGHĨA của Chiếu dời đô?', [
    ['Thể hiện tầm nhìn sáng suốt của vua Lý Thái Tổ', YN[0]],
    ['Mở ra thời kì mới của dân tộc', YN[0]],
    ['Để vua được ở gần quê nhà', YN[1]],
    ['Đặt nền móng cho sự phát triển lâu dài của đất nước', YN[0]],
  ], 'Ý nghĩa: tầm nhìn sáng suốt của vua; mở ra thời kì mới, đặt nền móng cho sự phát triển lâu dài.', dc(3, 4), 1),

  // ===== 🗺️ Bản đồ: bấm vào vùng =====
  map('now', B.mc('lsb1', 'Bấm vào nước nằm ở phía BẮC Việt Nam.', NUOC, 0,
    'Trung Quốc ở phía bắc nước ta.', MAP)),
  map('now', B.mc('lsb2', 'Bấm vào nước Lào.', NUOC, 1, 'Lào giáp phía tây nước ta.', MAP)),
  map('now', B.mc('lsb3', 'Bấm vào nước Cam-pu-chia.', NUOC, 2, 'Cam-pu-chia giáp phía tây nam nước ta.', MAP)),
  map('now', B.mc('lsb4', 'Bấm vào nước KHÔNG giáp phần đất liền Việt Nam.', NUOC, 3,
    'Thái Lan không giáp đất liền nước ta. Nước ta chỉ giáp: Trung – Lào – Cam.', MAP)),
  map('now', B.mc('lsb5', 'Vùng biển của nước ta thuộc biển nào? Bấm vào biển đó.', ['Biển Đông', 'Vịnh Thái Lan'], 0,
    'Vùng biển nước ta thuộc Biển Đông (phía đông và phía nam đất liền).', MAP)),
  map('now', B.mc('lsb6', 'Bấm vào quần đảo Hoàng Sa.', DAO, 0, 'Hoàng Sa ở phía bắc, Trường Sa ở phía nam.', MAP)),
  map('now', B.mc('lsb7', 'Bấm vào quần đảo Trường Sa.', DAO, 1, 'Hoàng Sa ở phía bắc, Trường Sa ở phía nam.', MAP)),
  map('xua', B.mc('lsb8', 'Bấm vào vùng của nước Văn Lang – Âu Lạc.', XUA, 0, 'Bắc – Văn Lang · Trung – Chăm-pa · Nam – Phù Nam.', MAP)),
  map('xua', B.mc('lsb9', 'Bấm vào vùng của vương quốc Chăm-pa.', XUA, 1, 'Bắc – Văn Lang · Trung – Chăm-pa · Nam – Phù Nam.', MAP)),
  map('xua', B.mc('lsb10', 'Bấm vào vùng của vương quốc Phù Nam.', XUA, 2, 'Bắc – Văn Lang · Trung – Chăm-pa · Nam – Phù Nam.', MAP)),
  map('kinh-do', B.mc('lsb11', 'Bấm vào kinh đô Phong Châu của nước Văn Lang.', KINH_DO, 0, 'Phong Châu – Phú Thọ (hai chữ P).', MAP)),
  map('kinh-do', B.mc('lsb12', 'Năm 1010, vua Lý Thái Tổ dời đô ĐI từ đâu? Bấm vào nơi đó.', KINH_DO, 1,
    'Dời đi từ Hoa Lư (Ninh Bình). 1010: Hoa Lư → Đại La → Thăng Long.', MAP)),
  map('kinh-do', B.mc('lsb13', 'Năm 1010, vua Lý Thái Tổ dời đô ĐẾN thành Đại La, đổi tên là gì? Bấm vào nơi đó.', KINH_DO, 2,
    'Thành Đại La đổi tên là Thăng Long (Hà Nội ngày nay).', MAP)),
  map('kinh-do', B.mc('lsb14', 'Năm 938, quân ta đánh tan quân Nam Hán ở đâu? Bấm vào nơi đó.', KINH_DO, 3, 'Sông Bạch Đằng – năm 938.', MAP)),
];

export const LS_QUESTIONS: Question[] = QUESTIONS_LS;
export const LS_MAP_COUNT = QUESTIONS_LS.filter((q) => q.topicId === 'ls-ban-do').length;

const exam = (id: string, title: string, questionIds: string[]): Exam => ({
  id,
  title,
  source: LS_DE_CUONG_SOURCE,
  durationMin: LS_EXAM_MIN,
  questionIds,
  subject: 'ls',
});

export const LS_EXAMS: Exam[] = [
  // Số 1: đúng các câu trong đề cương
  exam('ls-de-cuong-1', 'Đề cương CK1 số 1', ['lsd1', 'lsd3', 'lsd5', 'lsd6', 'lsd7', 'lsd8', 'lsd9', 'lsd13', 'lsd14', 'lsd15', 'lsd17', 'lsd18', 'lsd20', 'lsd21',
    'lsq1', 'lsq3', 'lsq4', 'lsq5', 'lsq8', 'lsq9', 'lsx2', 'lsx8', 'lsx10', 'lsx13', 'lsx17']),
  // Số 2, 3: cùng nội dung, đổi cách hỏi + bản đồ
  exam('ls-de-cuong-2', 'Đề cương CK1 số 2', ['lsb1', 'lsb6', 'lsd2', 'lsd4', 'lsd10', 'lsd11', 'lsd16', 'lsd19', 'lsd22', 'lsq2', 'lsq6', 'lsq10', 'lsq12', 'lsq14',
    'lsb9', 'lsx1', 'lsx3', 'lsx6', 'lsx11', 'lsx15', 'lsb12']),
  exam('ls-de-cuong-3', 'Đề cương CK1 số 3', ['lsb4', 'lsb7', 'lsd12', 'lsd23', 'lsd5', 'lsd7', 'lsd20', 'lsq7', 'lsq11', 'lsq13', 'lsq15', 'lsq9', 'lsb10',
    'lsx4', 'lsx5', 'lsx7', 'lsx9', 'lsx12', 'lsx14', 'lsx16', 'lsb11', 'lsb14']),
];
