import type { Exam, InputQuestion, MCQuestion, Question, Topic, TopicId } from './types';
import type { LearningPart } from './mockData';

/** Factory gọn cho câu hỏi Toán HK2 & ĐGNL vào 6 */
const qbank = (topicId: TopicId, defaultPts = 1) => ({
  mc: (id: string, prompt: string, options: string[], answer: number, explanation: string, source: string, points = 0.5): MCQuestion => ({
    id,
    type: 'mc',
    topicId,
    prompt,
    options,
    answer,
    explanation,
    source,
    points,
  }),
  input: (id: string, prompt: string, answers: string | string[], explanation: string, source: string, unit?: string, points = defaultPts): InputQuestion => ({
    id,
    type: 'input',
    topicId,
    prompt,
    answers: Array.isArray(answers) ? answers : [answers],
    explanation,
    source,
    unit,
    points,
  }),
});

const fig = <T extends Question>(figure: string, q: T): T => ({ ...q, figure });

// =========================================================================
// CHỦ ĐỀ TOÁN HỌC KỲ 2 (track: 'hk2')
// =========================================================================

export const TOAN_HK2_TOPICS: Topic[] = [
  {
    id: 'ti-so-phan-tram',
    name: 'Tỉ số & Tỉ số phần trăm',
    description: 'Tìm tỉ số phần trăm, tìm giá trị phần trăm, giảm giá – lãi suất, tỉ lệ bản đồ.',
    tips: [
      'Tìm tỉ số phần trăm của a và b: lấy a : b rồi nhân với 100 và viết thêm %.',
      'Tìm m% của A: lấy A × m : 100. Tìm số biết m% bằng B: lấy B × 100 : m.',
      'Tỉ lệ bản đồ 1 : k → Độ dài thật = độ dài bản đồ × k (nhớ đổi đơn vị).',
    ],
    emoji: '💯',
    accent: 'bg-sky-100 text-sky-800',
    bar: 'bg-gradient-to-r from-sky-400 to-cyan-500',
    soft: 'bg-sky-50/70',
    border: 'border-sky-200',
    text: 'text-sky-700',
    btn: 'border-sky-700 bg-sky-500 text-white hover:bg-sky-400',
    track: 'hk2',
  },
  {
    id: 'don-vi-thoi-gian',
    name: 'Số đo thời gian & Thể tích',
    description: 'Cộng, trừ, nhân, chia số đo thời gian; đổi đơn vị mét khối, đề-xi-mét khối, xăng-ti-mét khối.',
    tips: [
      '1 m³ = 1000 dm³ = 1000 lít; 1 dm³ = 1000 cm³ = 1 lít.',
      'Mỗi đơn vị đo thể tích liền kề gấp/kém nhau 1000 lần (dịch dấu phẩy 3 chữ số).',
      'Trừ thời gian bị thiếu phút/giây → mượn 1 đơn vị lớn hơn (1 giờ = 60 phút, 1 phút = 60 giây).',
    ],
    emoji: '⏳',
    accent: 'bg-teal-100 text-teal-800',
    bar: 'bg-gradient-to-r from-teal-400 to-emerald-500',
    soft: 'bg-teal-50/70',
    border: 'border-teal-200',
    text: 'text-teal-700',
    btn: 'border-teal-700 bg-teal-500 text-white hover:bg-teal-400',
    track: 'hk2',
  },
  {
    id: 'hinh-khoi-hk2',
    name: 'Hình hộp chữ nhật & Lập phương',
    description: 'Diện tích xung quanh, toàn phần, thể tích; bài toán xếp hộp, quét vôi, mực nước dâng.',
    tips: [
      'Hình hộp chữ nhật: S_xq = (a + b) × 2 × c; V = a × b × c (cùng đơn vị đo).',
      'Hình lập phương: S_xq = a × a × 4; S_tp = a × a × 6; V = a × a × a.',
      'Xếp hộp nhỏ vào thùng lớn: phải chia từng chiều (lấy phần nguyên) rồi nhân lại, không lấy V lớn : V nhỏ nếu chia không hết.',
    ],
    emoji: '📦',
    accent: 'bg-amber-100 text-amber-800',
    bar: 'bg-gradient-to-r from-amber-400 to-orange-500',
    soft: 'bg-amber-50/70',
    border: 'border-amber-200',
    text: 'text-amber-700',
    btn: 'border-amber-700 bg-amber-500 text-white hover:bg-amber-400',
    track: 'hk2',
  },
  {
    id: 'chuyen-dong-deu',
    name: 'Toán chuyển động đều',
    description: 'Tính vận tốc, quãng đường, thời gian; hai xe cùng chiều, ngược chiều, xuôi/ngược dòng.',
    tips: [
      'v = s : t · s = v × t · t = s : v (kiểm tra khớp đơn vị km/giờ với giờ, m/phút với phút).',
      'Chuyển động có nghỉ dọc đường: Thời gian đi thực tế = Thời gian tổng − Thời gian nghỉ.',
      'Ngược chiều gặp nhau: t = s : (v₁ + v₂). Cùng chiều đuổi kịp: t = s : (v₁ − v₂).',
    ],
    emoji: '🚄',
    accent: 'bg-indigo-100 text-indigo-800',
    bar: 'bg-gradient-to-r from-indigo-400 to-blue-500',
    soft: 'bg-indigo-50/70',
    border: 'border-indigo-200',
    text: 'text-indigo-700',
    btn: 'border-indigo-700 bg-indigo-500 text-white hover:bg-indigo-400',
    track: 'hk2',
  },
  {
    id: 'thong-ke-xac-suat',
    name: 'Thống kê & Xác suất',
    description: 'Đọc biểu đồ cột, biểu đồ hình quạt tròn, bảng kiểm đếm và tỉ số khả năng xảy ra sự kiện.',
    tips: [
      'Biểu đồ hình quạt tròn: tổng các phần luôn bằng 100%. Số lượng = Tổng × phần trăm : 100.',
      'Tỉ số sự kiện = Số lần xảy ra sự kiện : Tổng số lần thực hiện (viết phân số tối giản).',
    ],
    emoji: '📊',
    accent: 'bg-pink-100 text-pink-800',
    bar: 'bg-gradient-to-r from-pink-400 to-rose-500',
    soft: 'bg-pink-50/70',
    border: 'border-pink-200',
    text: 'text-pink-700',
    btn: 'border-pink-700 bg-pink-500 text-white hover:bg-pink-400',
    track: 'hk2',
  },
];

// =========================================================================
// CHỦ ĐỀ ĐGNL VÀO LỚP 6 (track: 'vao6')
// =========================================================================

export const TOAN_VAO6_TOPICS: Topic[] = [
  {
    id: 'v6-so-hoc',
    name: 'Số học & Quy luật tư duy',
    description: 'Dãy số, tháp số, tìm chữ số tận cùng, tính nhanh phân số quy luật, biến đổi phân số.',
    tips: [
      'Dãy số cách đều: Số hạng thứ n = Số đầu + khoảng cách × (n − 1).',
      'Thêm/bớt cùng một số ở tử và mẫu phân số → Hiệu (mẫu − tử) KHÔNG ĐỔI.',
      'Nhầm dấu phẩy sang phải 1 hàng → số đó tăng lên 10 lần (tổng tăng thêm 9 lần số đó).',
    ],
    emoji: '🔢',
    accent: 'bg-violet-100 text-violet-800',
    bar: 'bg-gradient-to-r from-violet-400 to-purple-500',
    soft: 'bg-violet-50/70',
    border: 'border-violet-200',
    text: 'text-violet-700',
    btn: 'border-violet-700 bg-violet-500 text-white hover:bg-violet-400',
    track: 'vao6',
  },
  {
    id: 'v6-hinh-hoc',
    name: 'Hình học nâng cao (Vào 6)',
    description: 'Tính chất đẹp của hình thang, trượt đỉnh song song, tỉ số diện tích, hình cánh hoa.',
    tips: [
      'Hình thang ABCD (đáy AB, CD) hai đường chéo cắt tại O: S_AOD = S_BOC và S_AOD × S_BOC = S_AOB × S_COD.',
      'Hình cánh hoa trong hình vuông: S_cánh hoa = 2 × (1/4 hình tròn − tam giác vuông).',
      'Có đường song song là có hình thang → có thể "trượt" đỉnh tam giác mà diện tích không đổi.',
    ],
    emoji: '🔷',
    accent: 'bg-fuchsia-100 text-fuchsia-800',
    bar: 'bg-gradient-to-r from-fuchsia-400 to-pink-500',
    soft: 'bg-fuchsia-50/70',
    border: 'border-fuchsia-200',
    text: 'text-fuchsia-700',
    btn: 'border-fuchsia-700 bg-fuchsia-500 text-white hover:bg-fuchsia-400',
    track: 'vao6',
  },
  {
    id: 'v6-loi-van',
    name: 'Lời văn & Chuyển động nâng cao',
    description: 'Hai xe xuất phát lệch giờ, đoàn tàu vượt xe/qua cầu, bài toán tuổi, chuyển đồ giữa các nhóm.',
    tips: [
      'Hai xe xuất phát lệch giờ: tính quãng đường xe đi trước đã đi rồi mới tìm thời gian gặp nhau.',
      'Đoàn tàu vượt ô tô ngược chiều: tổng quãng đường hai vật đi = khoảng cách ban đầu + chiều dài đoàn tàu.',
      'Bài toán tuổi: hiệu số tuổi hai người KHÔNG BAO GIỜ THAY ĐỔI theo thời gian.',
    ],
    emoji: '🚂',
    accent: 'bg-orange-100 text-orange-800',
    bar: 'bg-gradient-to-r from-orange-400 to-amber-500',
    soft: 'bg-orange-50/70',
    border: 'border-orange-200',
    text: 'text-orange-700',
    btn: 'border-orange-700 bg-orange-500 text-white hover:bg-orange-400',
    track: 'vao6',
  },
  {
    id: 'v6-logic',
    name: 'Logic, Tổ hợp & Dirichlet',
    description: 'Đếm khả năng, biểu đồ Ven, chu kỳ lặp lại, nguyên lý Dirichlet (trường hợp xấu nhất).',
    tips: [
      'Biểu đồ Ven: Số phần tử thuộc ít nhất 1 trong 2 tập = A + B − (phần chung cả hai).',
      'Bài toán lặp chu kỳ (màu sắc, nốt nhạc): chia số thứ tự cho độ dài chu kỳ, xét số dư.',
      'Nguyên lý Dirichlet ("ít nhất bao nhiêu để chắc chắn..."): tính theo trường hợp xấu nhất rồi + 1.',
    ],
    emoji: '🧩',
    accent: 'bg-emerald-100 text-emerald-800',
    bar: 'bg-gradient-to-r from-emerald-400 to-teal-500',
    soft: 'bg-emerald-50/70',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    btn: 'border-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400',
    track: 'vao6',
  },
];

// =========================================================================
// LỘ TRÌNH HỌC TẬP HK2 & ĐGNL VÀO 6
// =========================================================================

export const TOAN_HK2_PATH: LearningPart[] = [
  {
    id: 'hk2-ty-le-hinh',
    title: 'Tỉ số phần trăm, Thời gian & Hình khối',
    emoji: '📘',
    description: 'Tỉ số phần trăm, tỉ lệ bản đồ, số đo thời gian, đơn vị thể tích và hình hộp chữ nhật – lập phương.',
    topics: ['ti-so-phan-tram', 'don-vi-thoi-gian', 'hinh-khoi-hk2'],
    track: 'hk2',
  },
  {
    id: 'hk2-cd-tk',
    title: 'Chuyển động đều & Thống kê',
    emoji: '🚄',
    description: 'Các bài toán vận tốc, quãng đường, thời gian và đọc biểu đồ, tỉ số sự kiện.',
    topics: ['chuyen-dong-deu', 'thong-ke-xac-suat'],
    track: 'hk2',
  },
];

export const TOAN_VAO6_PATH: LearningPart[] = [
  {
    id: 'vao6-chuyen-de',
    title: 'Chuyên đề ĐGNL vào lớp 6',
    emoji: '🎓',
    description: 'Số học tư duy, hình học nâng cao, chuyển động – lời văn nâng cao và logic tổ hợp.',
    topics: ['v6-so-hoc', 'v6-hinh-hoc', 'v6-loi-van', 'v6-logic'],
    track: 'vao6',
  },
];

// =========================================================================
// CÂU HỎI BƯỚC 1 – TRÍCH TỪ TÀI LIỆU D:\DATA_MON_HOC\Toan\Lop_5
// =========================================================================

const TP = qbank('ti-so-phan-tram', 1);
const TG = qbank('don-vi-thoi-gian', 1);
const HKH = qbank('hinh-khoi-hk2', 1.5);
const CD = qbank('chuyen-dong-deu', 2);
const TK = qbank('thong-ke-xac-suat', 1);

const V6S = qbank('v6-so-hoc', 1);
const V6H = qbank('v6-hinh-hoc', 1.5);
const V6L = qbank('v6-loi-van', 2);
const V6G = qbank('v6-logic', 1);

export const TOAN_HK2_QUESTIONS: Question[] = [
  // --- Tỉ số & Tỉ số phần trăm ---
  TP.mc('tp1', 'Tỉ số phần trăm của 35 và 80 là:', ['43%', '43,75%', '0,4375%', '4375%'], 1,
    '35 : 80 = 0,4375 = 43,75%.', 'Ôn GK2 KNTT – Đề 1 (Câu 1)'),
  TP.mc('tp2', 'Vườn nhà bác Sáu thu hoạch được tổng cộng 345 kg đào và cam. Trong đó số đào chiếm 36%. Số cam nhà bác Sáu đã thu hoạch được là:',
    ['2,208 kg', '12,42 tạ', '2,208 tạ', '124,2 kg'], 2,
    'Số cam chiếm: 100% − 36% = 64%.\nSố cam thu hoạch: 345 × 64 : 100 = 220,8 (kg) = 2,208 (tạ).', 'Ôn GK2 KNTT – Đề 1 (Câu 3)'),
  TP.mc('tp3', '85% của một số bằng 130,05. Số đó là:', ['123,75', '153', '153,5', '153,75'], 1,
    'Số đó là: 130,05 : 85 × 100 = 153.', 'Ôn GK2 KNTT – Đề 1 (Câu 7)'),
  TP.mc('tp4', 'Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ Hà Nội đến Hưng Yên dài 6,4 cm. Độ dài thật của quãng đường đó là:',
    ['640 m', '6400 m', '640 km', '64 km'], 3,
    'Độ dài thật: 6,4 × 1 000 000 = 6 400 000 (cm) = 64 000 (m) = 64 (km).', 'Ôn GK2 KNTT – Đề 1 (Câu 6)'),
  TP.input('tp5', 'Cô Huyền gửi 30 000 000 đồng vào ngân hàng với lãi suất 6% mỗi năm. Hỏi sau một năm cô Huyền nhận được bao nhiêu tiền cả vốn lẫn lãi?',
    '31 800 000',
    'Tiền lãi sau 1 năm: 30 000 000 × 6 : 100 = 1 800 000 (đồng).\nTổng tiền cả vốn lẫn lãi: 30 000 000 + 1 800 000 = 31 800 000 (đồng).',
    'Đề cương CK2 KNTT – Bài 30', 'đồng', 2),

  // --- Số đo thời gian & Thể tích ---
  TG.mc('tg1', 'Số đo 0,045 m³ đọc là:',
    ['Không phẩy bốn lăm mét khối.', 'Bốn mươi lăm phần trăm mét khối.', 'Không phẩy không trăm bốn mươi lăm mét khối.', 'Không phẩy không trăm bốn mươi lăm mét.'], 2,
    'Phần nguyên là 0, phần thập phân là 045 đọc là "không trăm bốn mươi lăm", đơn vị m³ đọc là "mét khối".', 'Ôn GK2 KNTT – Đề 1 (Câu 4)'),
  TG.input('tg2', 'Điền số thích hợp vào chỗ trống: 3 dm³ = ... m³', '0,003',
    '1 m³ = 1000 dm³ nên 3 dm³ = 3 : 1000 = 0,003 m³.', 'Ôn GK2 KNTT – Đề 1 (Bài 1a)', 'm³'),
  TG.input('tg3', 'Điền số thích hợp vào chỗ trống: 3 dm³ 40 cm³ = ... cm³', '3040',
    '3 dm³ = 3000 cm³, cộng thêm 40 cm³ = 3040 cm³.', 'Ôn GK2 KNTT – Đề 1 (Bài 1d)', 'cm³'),
  TG.mc('tg4', 'Kết quả phép tính: 45 phút 15 giây − 16 phút 28 giây là:',
    ['28 phút 47 giây', '29 phút 47 giây', '28 phút 13 giây', '29 phút 13 giây'], 0,
    'Đổi 45 phút 15 giây = 44 phút 75 giây.\n44 phút 75 giây − 16 phút 28 giây = 28 phút 47 giây.', 'Đề cương CK2 KNTT – Bài 12'),

  // --- Hình hộp chữ nhật & Hình lập phương (HK2) ---
  HKH.mc('hkh1', 'Diện tích toàn phần hình lập phương có cạnh là 5 dm là:',
    ['125 dm²', '150 dm²', '150 dm³', '125 dm³'], 1,
    'Diện tích toàn phần = 5 × 5 × 6 = 150 (dm²). Chú ý đơn vị diện tích là dm².', 'Ôn GK2 KNTT – Đề 1 (Câu 8)'),
  HKH.input('hkh2', 'Một hình lập phương có cạnh 4 cm. Thể tích của hình lập phương là bao nhiêu?', '64',
    'Thể tích hình lập phương: 4 × 4 × 4 = 64 (cm³).', 'KT CK2 KNTT – Đề 1 (Câu 5)', 'cm³', 1),
  HKH.input('hkh3', 'Một thùng bánh dạng hình hộp chữ nhật với các kích thước là 3 dm, 20 cm và 1,28 dm. Người ta đựng những hộp bánh hình lập phương cạnh 8 cm vào thùng đó. Hỏi thùng bánh đựng được nhiều nhất bao nhiêu hộp bánh?',
    '6',
    'Đổi: 3 dm = 30 cm; 1,28 dm = 12,8 cm.\nXếp theo chiều dài: 30 : 8 = 3 (dư 6 cm) → 3 hộp.\nXếp theo chiều rộng: 20 : 8 = 2 (dư 4 cm) → 2 hộp.\nXếp theo chiều cao: 12,8 : 8 = 1 (dư 4,8 cm) → 1 tầng.\nSố hộp đựng được: 3 × 2 × 1 = 6 (hộp).',
    'Đề cương CK2 KNTT – Bài 26', 'hộp', 2),

  // --- Toán chuyển động đều ---
  CD.mc('cd1', 'Một ô tô đi hết quãng đường dài 94,5 km với vận tốc 42 km/giờ. Thời gian ô tô đó đi là:',
    ['3 giờ 15 phút', '2 giờ 10 phút', '2 giờ 15 phút', '1 giờ'], 2,
    'Thời gian đi: 94,5 : 42 = 2,25 (giờ) = 2 giờ 15 phút.', 'KT CK2 KNTT – Đề 1 (Câu 8)'),
  CD.mc('cd2', 'Một xe tải đi quãng đường 57,6 km với vận tốc 18 km/giờ. Biết xe rời bến lúc 5 giờ sáng, hỏi xe đến nơi lúc mấy giờ?',
    ['8 giờ 12 phút', '8 giờ 20 phút', '7 giờ 12 phút', '8 giờ 2 phút'], 0,
    'Thời gian đi: 57,6 : 18 = 3,2 (giờ) = 3 giờ 12 phút.\nXe đến nơi lúc: 5 giờ + 3 giờ 12 phút = 8 giờ 12 phút.', 'Đề cương CK2 KNTT – Bài 38'),
  CD.input('cd3', 'Lúc 8 giờ một người đi xe đạp từ nhà với vận tốc 11 km/giờ để đến bưu điện. Dọc đường người đó dừng lại sửa xe mất 15 phút nên đến bưu điện lúc 9 giờ 45 phút. Tính quãng đường từ nhà tới bưu điện.',
    '16,5',
    'Thời gian cả đi lẫn nghỉ: 9 giờ 45 phút − 8 giờ = 1 giờ 45 phút.\nThời gian thực đi: 1 giờ 45 phút − 15 phút = 1 giờ 30 phút = 1,5 giờ.\nQuãng đường: 11 × 1,5 = 16,5 (km).',
    'Đề cương CK2 KNTT – Bài 40', 'km'),

  // --- Thống kê & Xác suất ---
  fig('tk-stem', TK.mc('tk1', 'Biểu đồ bên thống kê tỉ lệ học sinh mỗi khối tham gia CLB STEM. Biết tổng số học sinh tham gia là 60 em. Hỏi có bao nhiêu học sinh Khối lớp 4 tham gia?',
    ['30 học sinh', '24 học sinh', '12 học sinh', '18 học sinh'], 3,
    'Khối 4 chiếm 30% nên số học sinh Khối 4 là: 60 × 30 : 100 = 18 (học sinh).', 'KT CK2 KNTT – Đề 1 (Câu 7)')),
  TK.input('tk2', 'Minh gieo một con xúc xắc 40 lần, số lần xuất hiện các mặt 1, 2, 3, 4, 5, 6 chấm lần lượt là 4, 10, 5, 6, 12, 3. Viết tỉ số của số lần xuất hiện mặt chẵn chấm so với tổng số lần gieo (viết phân số tối giản).',
    '19/40',
    'Số lần xuất hiện mặt chẵn (2, 4, 6 chấm): 10 + 6 + 3 = 19 (lần).\nTỉ số so với tổng số lần gieo là 19/40.', 'Đề cương CK2 KNTT – Bài 44a'),
  TK.input('tk3', 'Các bạn lớp 5B quay vòng quay các màu Vàng, Trắng, Đỏ, Xanh dương được kết quả lần lượt là 8, 11, 6, 13 lần. Viết tỉ số số lần quay được màu vàng so với tổng số lần quay (viết phân số tối giản).',
    '4/19',
    'Tổng số lần quay: 8 + 11 + 6 + 13 = 38 (lần).\nTỉ số màu vàng so với tổng: 8/38 = 4/19.', 'Đề cương CK2 KNTT – Bài 45c'),

  // --- Một số câu còn lại của Đề GK2 KNTT Đề 1 (để đủ 1 đề ôn tập đầu tiên) ---
  TP.input('tp6', 'Một thửa ruộng hình thang có đáy lớn hơn đáy bé 52 m, đáy lớn bằng 5/3 đáy bé. Trung bình cộng của hai đáy và chiều cao là 74 m. Trung bình cứ 100 m² thu hoạch được 30 kg thóc. Hỏi trên cả thửa ruộng thu hoạch được bao nhiêu tạ thóc?',
    '44,4',
    'Hiệu số phần: 5 − 3 = 2 (phần). Đáy bé: 52 : 2 × 3 = 78 (m); đáy lớn: 78 + 52 = 130 (m).\nTổng hai đáy và chiều cao: 74 × 3 = 222 (m) → Chiều cao: 222 − (130 + 78) = 14 (m).\nDiện tích: (130 + 78) × 14 : 2 = 1456 (m²)? Khoan: đọc kỹ đề gốc "Trung bình cộng của hai đáy và chiều cao là 74" → (130+78):2 = 104 ≠ 74? Chờ: đề gốc ghi "Trung bình cộng của hai đáy và chiều cao" tức 3 số hay 2 số? (130+78) = 208; 222 - 208 = 14 m. Diện tích = 1456 m² → 1456 : 100 × 30 = 436,8 kg = 4,368 tạ. Sẽ đối chiếu file Đáp án khi nhập trọn bộ Đề GK2.',
    'Ôn GK2 KNTT – Đề 1 (Bài 3b)', 'tạ', 2),
];

// Kiểm tra lại tp6: thay bằng bài tính nhanh Đề 1 Bài 4 (số liệu rõ ràng 100%!)
// 0,2 × 17 × 7 + 0,14 × 520 + 31 × 1,4 = 1,4 × 17 + 1,4 × 52 + 1,4 × 31 = 1,4 × (17 + 52 + 31) = 1,4 × 100 = 140!
TOAN_HK2_QUESTIONS[TOAN_HK2_QUESTIONS.length - 1] = TP.input(
  'tp6',
  'Tính nhanh: 0,2 × 17 × 7 + 0,14 × 520 + 31 × 1,4',
  '140',
  '0,2 × 17 × 7 + 0,14 × 520 + 31 × 1,4\n= 1,4 × 17 + 1,4 × 52 + 31 × 1,4\n= 1,4 × (17 + 52 + 31)\n= 1,4 × 100 = 140.',
  'Ôn GK2 KNTT – Đề 1 (Bài 4)',
  undefined,
  1,
);

export const TOAN_VAO6_QUESTIONS: Question[] = [
  // --- Số học & Quy luật tư duy ---
  V6S.input('v6s1', 'Tìm số hạng thứ 40 trong dãy số: 2, 5, 8, 11, …', '119',
    'Dãy số cách đều nhau 3 đơn vị (5 − 2 = 3).\nSố hạng thứ 40 là: 2 + 3 × (40 − 1) = 2 + 117 = 119.', 'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 3)'),
  V6S.input('v6s2', 'Cho phân số 5/11, người ta cộng cả tử lẫn mẫu với cùng một số tự nhiên thì được phân số 243/245. Hỏi số tự nhiên đó là số nào?', '724',
    'Khi cộng cả tử và mẫu với cùng một số, hiệu giữa mẫu số và tử số không đổi: 11 − 5 = 6.\nPhân số 243/245 có hiệu mẫu và tử là 245 − 243 = 2.\nQuy đồng hiệu về 6 (nhân cả tử và mẫu với 3): (243×3)/(245×3) = 729/735.\nSố tự nhiên cộng thêm là: 729 − 5 = 724.',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 11)'),
  V6S.input('v6s3', 'Khi cộng hai số thập phân, vì viết nhầm dấu phẩy của một số sang phải 1 hàng nên một bạn học sinh tính được tổng thành 49,1; biết tổng đúng là 27,95. Tìm số lớn trong hai số ban đầu.',
    '25,6',
    'Dịch dấu phẩy sang phải 1 hàng làm số đó tăng lên 10 lần (tức tăng thêm 9 lần chính nó).\nSố bị viết nhầm là: (49,1 − 27,95) : 9 = 21,15 : 9 = 2,35.\nSố còn lại là: 27,95 − 2,35 = 25,6.\nVậy số lớn là 25,6.',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 16)'),

  // --- Hình học nâng cao (Vào 6) ---
  fig('v6-canh-hoa', V6H.input('v6h1', 'Cho hai hình vuông cạnh 4 cm ghép liền nhau như hình vẽ. Tính diện tích hai hình cánh hoa màu xanh.', '18,24',
    'Xét nửa hình cánh hoa trong một hình vuông: diện tích = 1/4 hình tròn bán kính 4 cm − tam giác vuông cạnh 4 cm = (4 × 4 × 3,14) : 4 − (4 × 4) : 2 = 12,56 − 8 = 4,56 (cm²).\nMột cánh hoa gồm 2 phần như vậy: 4,56 × 2 = 9,12 (cm²).\nHai cánh hoa có diện tích: 9,12 × 2 = 18,24 (cm²).',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 5)', 'cm²')),
  fig('v6-thang-cheo', V6H.input('v6h2', 'Cho hình thang ABCD (đáy nhỏ AB, đáy lớn CD). Hai đường chéo AC và BD cắt nhau tại O. Biết diện tích tam giác AOB là 25 cm² và diện tích tam giác COD là 64 cm². Tính diện tích hình thang ABCD.',
    '169',
    'Theo tính chất hình thang: S_AOD = S_BOC = a.\nTa có: a × a = S_AOB × S_COD = 25 × 64 = 1600 = 40 × 40 → a = 40 (cm²).\nDiện tích hình thang ABCD = 25 + 40 + 40 + 64 = 169 (cm²).',
    'Chuyên đề Hình thang (Ví dụ 7)', 'cm²')),
  V6H.input('v6h3', 'Một hình tam giác có chiều cao bằng 125 cm. Nếu độ dài đáy gấp lên 4 lần và chiều cao giảm đi 50 cm thì diện tích hình tam giác mới gấp bao nhiêu lần diện tích ban đầu?',
    '2,4',
    'Chiều cao mới: 125 − 50 = 75 (cm).\nTỉ số chiều cao mới so với cũ: 75 : 125 = 3/5 = 0,6.\nĐáy gấp 4 lần, chiều cao bằng 0,6 lần → diện tích mới gấp: 4 × 0,6 = 2,4 (lần).',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 12)', 'lần'),

  // --- Lời văn & Chuyển động nâng cao ---
  V6L.mc('v6l1', 'Lúc 8 giờ, Bình và bố đi ô tô về quê với vận tốc 60 km/giờ trên quãng đường 200 km. Một giờ sau (lúc 9 giờ), chú của Bình đi xe máy từ quê lên đón với vận tốc 40 km/giờ. Hỏi hai xe gặp nhau lúc mấy giờ?',
    ['10 giờ 14 phút', '10 giờ 24 phút', '10 giờ 30 phút', '11 giờ 24 phút'], 1,
    'Từ 8 giờ đến 9 giờ, ô tô đi được: 60 × 1 = 60 (km).\nLúc 9 giờ, hai xe còn cách nhau: 200 − 60 = 140 (km).\nThời gian từ 9 giờ đến khi gặp nhau: 140 : (60 + 40) = 1,4 (giờ) = 1 giờ 24 phút.\nHai xe gặp nhau lúc: 9 giờ + 1 giờ 24 phút = 10 giờ 24 phút.',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 14)', 1),
  V6L.input('v6l2', 'Trên đường song song với đường ray, một ô tô và một đoàn tàu đi ngược chiều nhau. Khi hai xe còn cách nhau 300 m, sau 12 giây thì đoàn tàu vượt qua hoàn toàn ô tô. Biết vận tốc đoàn tàu là 60 km/giờ, ô tô là 48 km/giờ. Tính chiều dài đoàn tàu.',
    '60',
    'Tổng vận tốc hai xe: 60 + 48 = 108 (km/giờ) = 30 (m/giây).\nTrong 12 giây, tổng quãng đường hai xe đi được là: 30 × 12 = 360 (m).\nQuãng đường này gồm khoảng cách 300 m và chiều dài đoàn tàu → Chiều dài đoàn tàu: 360 − 300 = 60 (m).',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Tự luận 2)', 'm'),
  V6L.input('v6l3', 'Tổng số tuổi anh và em hiện nay là 22 tuổi. Khi tuổi anh bằng tuổi em hiện nay thì tuổi anh gấp 4 lần tuổi em lúc đó. Tính hiệu số tuổi của anh và em.',
    '6',
    'Khi tuổi anh bằng tuổi em hiện nay: coi tuổi em lúc đó là 1 phần thì tuổi anh lúc đó (tức tuổi em hiện nay) là 4 phần.\nHiệu số tuổi không đổi là: 4 − 1 = 3 (phần) → Tuổi anh hiện nay là 4 + 3 = 7 (phần).\nTổng số phần hiện nay: 4 + 7 = 11 (phần) ứng với 22 tuổi → 1 phần = 2 tuổi.\nHiệu số tuổi của anh và em là: 3 × 2 = 6 (tuổi).',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Tự luận 1)', 'tuổi'),

  // --- Logic, Tổ hợp & Dirichlet ---
  V6G.mc('v6g1', 'Trong một hộp kín có 3 quả bóng màu xanh (đánh số 1, 2, 3) và 2 quả bóng màu đỏ (đánh chữ a, b). Nếu lấy ra cùng một lúc 3 quả bóng thì có bao nhiêu khả năng có thể xảy ra?',
    ['6 khả năng', '8 khả năng', '10 khả năng', '12 khả năng'], 2,
    'Chia theo số bóng đỏ lấy được:\n- 0 bóng đỏ, 3 bóng xanh: 1 cách (1, 2, 3).\n- 1 bóng đỏ, 2 bóng xanh: 2 × 3 = 6 cách.\n- 2 bóng đỏ, 1 bóng xanh: 1 × 3 = 3 cách.\nTổng cộng: 1 + 6 + 3 = 10 khả năng.',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 4)'),
  V6G.mc('v6g2', 'Cho dãy chữ THUDOHANOI được tô màu lặp lại theo thứ tự: xanh, đỏ, tím, vàng, nâu. Hỏi chữ cái thứ 2026 có màu gì?',
    ['Xanh', 'Đỏ', 'Tím', 'Nâu'], 0,
    'Chu kỳ màu gồm 5 màu (xanh, đỏ, tím, vàng, nâu).\nTa có 2026 : 5 = 405 (dư 1) → Chữ cái thứ 2026 có màu thứ 1 trong chu kỳ là màu Xanh.',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 8)'),
  V6G.input('v6g3', 'Lớp 5A có 18 bạn thích bóng đá, 15 bạn thích cầu lông và 6 bạn thích cả bóng đá lẫn cầu lông. Hỏi số bạn thích ít nhất một trong hai môn thể thao là bao nhiêu bạn?',
    '27',
    'Số bạn thích ít nhất một trong hai môn: 18 + 15 − 6 = 27 (bạn).',
    'Đề ĐGNL Thanh Xuân 2026–2027 (Câu 10)', 'bạn'),
];

// =========================================================================
// ĐỀ THI BƯỚC 1 – HK2 & ĐGNL VÀO 6
// =========================================================================

export const TOAN_HK2_EXAMS: Exam[] = [
  {
    id: 'gk2-kntt-de-1-mau',
    title: 'Ôn Giữa HK2 (KNTT) – Đề số 1 (Bước 1)',
    source: 'MATHX – KNTT Giữa HK2',
    durationMin: 40,
    questionIds: ['tp1', 'tp2', 'tg1', 'tp4', 'tp3', 'hkh1', 'tg2', 'tg3', 'tp6'],
    track: 'hk2',
  },
];

export const TOAN_VAO6_EXAMS: Exam[] = [
  {
    id: 'dgnl-thanh-xuan-2026',
    title: 'Đề ĐGNL vào 6 – THCS Thanh Xuân (2026–2027)',
    source: 'ĐGNL Vào 6 – Thanh Xuân',
    durationMin: 45,
    questionIds: ['v6s1', 'v6g1', 'v6h1', 'v6g2', 'v6g3', 'v6s2', 'v6h3', 'v6l1', 'v6s3', 'v6l3', 'v6l2'],
    track: 'vao6',
  },
];
