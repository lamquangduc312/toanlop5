import { Play } from 'lucide-react';
import { FIGURES } from '../figures';
import { TOPICS, topicTrack } from '../mockData';
import type { MathTrack, TopicId } from '../types';
import MathTrackSwitch from './MathTrackSwitch';
import { Figure } from './QuestionCard';

interface Props {
  mathTrack?: MathTrack;
  onMathTrack?: (t: MathTrack) => void;
  /** Không truyền = đang xem trong cửa sổ nổi giữa lúc luyện bài → ẩn phần đầu và nút "Luyện dạng này" */
  onPractice?: (topicId: TopicId) => void;
  /** Đưa phần công thức của chủ đề đang luyện lên đầu */
  focusTopicId?: TopicId;
}

interface Section {
  id: string;
  title: string;
  topicId: TopicId;
  tracks: MathTrack[];
  figure: string;
  /** [tên, công thức] */
  formulas: [string, string][];
  notes: string[];
  example: { question: string; steps: string[] };
}

/** Bảng tổng hợp: hình – chu vi – diện tích – thể tích */
const SUMMARY: { shape: string; perimeter: string; area: string; volume: string }[] = [
  { shape: '🔺 Tam giác', perimeter: 'P = a + b + c', area: 'S = a × h : 2', volume: '—' },
  { shape: '📐 Tam giác vuông', perimeter: 'P = a + b + c', area: 'S = b × c : 2 (b, c: hai cạnh góc vuông)', volume: '—' },
  { shape: '🔷 Hình thang', perimeter: 'P = a + b + c + d', area: 'S = (a + b) × h : 2', volume: '—' },
  { shape: '⭕ Hình tròn', perimeter: 'C = d × 3,14 = r × 2 × 3,14', area: 'S = r × r × 3,14', volume: '—' },
  { shape: '📦 Hình hộp chữ nhật 📌', perimeter: '—', area: 'Sxq = (a + b) × 2 × c\nStp = Sxq + a × b × 2', volume: 'V = a × b × c' },
  { shape: '🧊 Hình lập phương 📌', perimeter: '—', area: 'Sxq = a × a × 4\nStp = a × a × 6', volume: 'V = a × a × a' },
];

const MISTAKES = [
  ['Quên chia 2', 'khi tính diện tích tam giác, tam giác vuông và hình thang.'],
  ['Nhầm chiều cao với cạnh bên', '– chiều cao phải vuông góc với đáy, không lấy cạnh bên xiên.'],
  ['Dùng đường kính d thay cho bán kính r', 'trong công thức diện tích hình tròn.'],
  ['Lập tỉ số diện tích', 'mà chưa chỉ ra hai tam giác chung đáy (hoặc chung chiều cao).'],
  ['Quên đổi đơn vị', 'trước khi tính. Diện tích: cm², dm², m²; thể tích: cm³, dm³, m³.'],
  ['Chưa rút gọn phân số', '– kết quả phải là phân số tối giản: 10/12 phải viết 5/6.'],
  ['Cộng cả mẫu số', '– cộng hai phân số cùng mẫu chỉ cộng tử, GIỮ NGUYÊN mẫu: 3/4 + 1/4 = 4/4 = 1 (không phải 4/8).'],
];

const SECTIONS: Section[] = [
  {
    id: 'phan-so',
    title: 'Phép tính với phân số',
    topicId: 'phep-tinh-ps',
    tracks: ['hk1'],
    figure: '',
    formulas: [
      ['Rút gọn', 'a/b = (a : k)/(b : k) – chia đến khi tối giản'],
      ['Cộng, trừ cùng mẫu', 'a/m + b/m = (a + b)/m'],
      ['Cộng, trừ khác mẫu', 'Quy đồng mẫu số trước rồi cộng, trừ tử số'],
      ['Nhân', 'a/b × c/d = (a × c)/(b × d)'],
      ['Chia', 'a/b : c/d = a/b × d/c'],
      ['Phân số của một số', 'Số đó × a/b'],
    ],
    notes: [
      'Kết quả luôn rút gọn đến phân số tối giản.',
      'So sánh khác mẫu: quy đồng rồi so tử số. Cùng tử số: mẫu bé hơn thì phân số lớn hơn.',
      'Biểu thức: trong ngoặc trước; nhân, chia trước – cộng, trừ sau.',
    ],
    example: {
      question: '3/4 + 5/6 = ?',
      steps: ['Quy đồng mẫu số 12: 3/4 = 9/12; 5/6 = 10/12', '9/12 + 10/12 = 19/12 (= 1 7/12)'],
    },
  },
  {
    id: 'tam-giac',
    title: 'Tam giác',
    topicId: 'tam-giac',
    tracks: ['hk1'],
    figure: 'st-tam-giac',
    formulas: [
      ['Chu vi', 'P = a + b + c'],
      ['Diện tích', 'S = a × h : 2'],
      ['Tìm chiều cao', 'h = S × 2 : a'],
      ['Tìm cạnh đáy', 'a = S × 2 : h'],
    ],
    notes: [
      'Đường cao là đoạn vuông góc kẻ từ một đỉnh đến cạnh đối diện. Mỗi tam giác có 3 đường cao, mỗi đường cao ứng với một cạnh đáy.',
      'Ba loại theo góc: tam giác nhọn (3 góc nhọn), tam giác tù (1 góc tù), tam giác vuông (1 góc vuông).',
      'Đáy và chiều cao phải cùng đơn vị đo.',
    ],
    example: {
      question: 'Tam giác có đáy 4,7 dm, chiều cao 35 cm. Tính diện tích.',
      steps: ['Đổi 4,7 dm = 47 cm.', 'S = 47 × 35 : 2 = 822,5 (cm²) = 8,225 dm².'],
    },
  },
  {
    id: 'tam-giac-vuong',
    title: 'Tam giác vuông',
    topicId: 'tam-giac',
    tracks: ['hk1'],
    figure: 'st-tam-giac-vuong',
    formulas: [['Diện tích', 'S = b × c : 2']],
    notes: [
      'Cạnh đối diện với góc vuông là cạnh huyền – cạnh dài nhất.',
      'Hai cạnh còn lại là hai cạnh góc vuông: cạnh này chính là chiều cao ứng với cạnh kia.',
    ],
    example: {
      question: 'Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Tính diện tích.',
      steps: ['S = 6 × 8 : 2 = 24 (cm²).'],
    },
  },
  {
    id: 'ti-so',
    title: 'Tỉ số diện tích tam giác',
    topicId: 'ti-so-dien-tich',
    tracks: ['hk1'],
    figure: 'ti-so-chung-cao',
    formulas: [
      ['Chung chiều cao', 'S₁ : S₂ = a₁ : a₂'],
      ['Chung đáy', 'S₁ : S₂ = h₁ : h₂'],
      ['M trung điểm BC', 'S(ABM) = S(ACM) = S(ABC) : 2'],
      ['D, E trung điểm AB, AC', 'S(ADE) = S(ABC) : 4'],
      ['D trên AB, E trên AC', 'S(ADE) : S(ABC) = (AD : AB) × (AE : AC)'],
    ],
    notes: [
      'So sánh diện tích mà không cần tính trực tiếp. Khi làm bài cần nói rõ: “hai tam giác chung chiều cao hạ từ A” hoặc “chung đáy BC”.',
      'Cách làm: tách hình phức tạp thành các tam giác chung đáy hoặc chung chiều cao, rồi lập tỉ số.',
    ],
    example: {
      question: 'Tứ giác ABDC có diện tích 100 cm², đường chéo BC chia thành tam giác ABC và BDC; chiều cao AH : DK = 3/2. Tính S(ABC).',
      steps: ['Hai tam giác chung đáy BC → S(ABC) : S(BDC) = AH : DK = 3/2.', 'S(ABC) = 100 : (3 + 2) × 3 = 60 (cm²).'],
    },
  },
  {
    id: 'hinh-thang',
    title: 'Hình thang',
    topicId: 'hinh-thang',
    tracks: ['hk1'],
    figure: 'st-hinh-thang',
    formulas: [
      ['Chu vi', 'P = a + b + c + d'],
      ['Diện tích', 'S = (a + b) × h : 2'],
      ['Chiều cao', 'h = S × 2 : (a + b)'],
      ['Tổng hai đáy', 'a + b = S × 2 : h'],
      ['Biết thêm hiệu hai đáy', 'đáy lớn = (tổng + hiệu) : 2;  đáy bé = (tổng – hiệu) : 2'],
    ],
    notes: [
      'Hình thang có một cặp cạnh đối diện song song (hai đáy); hai cạnh còn lại là cạnh bên.',
      'Hình thang vuông: một cạnh bên vuông góc với hai đáy → có hai góc vuông, cạnh bên đó là chiều cao.',
      'Hình thang cân: hai góc kề một đáy bằng nhau, hai cạnh bên bằng nhau.',
    ],
    example: {
      question: 'Hình thang có diện tích 91 cm², chiều cao 7 cm, đáy lớn hơn đáy bé 6 cm. Tìm hai đáy.',
      steps: ['Tổng hai đáy: 91 × 2 : 7 = 26 (cm).', 'Đáy lớn: (26 + 6) : 2 = 16 (cm); đáy bé: 16 – 6 = 10 (cm).'],
    },
  },
  {
    id: 'hinh-tron',
    title: 'Hình tròn',
    topicId: 'hinh-tron',
    tracks: ['hk1'],
    figure: 'st-hinh-tron',
    formulas: [
      ['Đường kính', 'd = r × 2'],
      ['Chu vi', 'C = d × 3,14 = r × 2 × 3,14'],
      ['Diện tích', 'S = r × r × 3,14'],
      ['Biết chu vi tìm bán kính', 'r = C : (2 × 3,14)'],
    ],
    notes: [
      'Bán kính r nối tâm O với một điểm trên đường tròn; đường kính d đi qua tâm, dài gấp đôi bán kính.',
      'Kiểm tra đề cho r hay d. Cho d thì tính r = d : 2 trước khi tính diện tích.',
      'Hình tròn nằm vừa trong hình vuông: r = cạnh hình vuông : 2.',
    ],
    example: {
      question: 'Tính diện tích hình tròn có chu vi 25,12 dm.',
      steps: ['r = 25,12 : (2 × 3,14) = 4 (dm).', 'S = 4 × 4 × 3,14 = 50,24 (dm²).'],
    },
  },
  {
    id: 'hinh-ghep',
    title: 'Hình ghép & phần tô đậm',
    topicId: 'hinh-ghep',
    tracks: ['hk1'],
    figure: 'vuong-tron-noi-tiep',
    formulas: [
      ['Phần tô đậm', 'S = S hình lớn – S phần bị cắt'],
      ['Hình ghép', 'S = tổng diện tích các hình nhỏ'],
      ['Nửa hình tròn', 'S = r × r × 3,14 : 2'],
      ['Lối đi quanh hồ tròn', 'S = S tròn lớn – S tròn nhỏ'],
    ],
    notes: ['4 phần tư hình tròn bằng nhau ghép lại được 1 hình tròn.', 'Tam giác tô đậm trong hình chữ nhật: lấy hình chữ nhật trừ các tam giác vuông xung quanh.'],
    example: {
      question: 'Hình vuông có diện tích 20 cm², hình tròn bên trong có đường kính bằng cạnh hình vuông. Tính phần tô đậm.',
      steps: ['r × r = (cạnh × cạnh) : 4 = 20 : 4 = 5 (cm²).', 'S hình tròn: 5 × 3,14 = 15,7 (cm²).', 'S tô đậm: 20 – 15,7 = 4,3 (cm²).'],
    },
  },
  {
    id: 'hop-chu-nhat',
    title: 'Hình hộp chữ nhật',
    topicId: 'hinh-khoi',
    tracks: ['hk1'],
    figure: 'st-hop-chu-nhat',
    formulas: [
      ['Diện tích xung quanh', 'Sxq = (a + b) × 2 × c'],
      ['Diện tích toàn phần', 'Stp = Sxq + a × b × 2'],
      ['Thể tích', 'V = a × b × c'],
    ],
    notes: ['6 mặt đều là hình chữ nhật (2 mặt đáy, 4 mặt bên); 8 đỉnh, 12 cạnh.', 'Tổng độ dài các cạnh = (a + b + c) × 4.'],
    example: {
      question: 'Hình hộp chữ nhật dài 8 cm, rộng 7 cm, cao 4 cm.',
      steps: ['Sxq = (8 + 7) × 2 × 4 = 120 (cm²).', 'Stp = 120 + 8 × 7 × 2 = 232 (cm²).', 'V = 8 × 7 × 4 = 224 (cm³).'],
    },
  },
  {
    id: 'lap-phuong',
    title: 'Hình lập phương',
    topicId: 'hinh-khoi',
    tracks: ['hk1'],
    figure: 'st-lap-phuong',
    formulas: [
      ['Diện tích xung quanh', 'Sxq = a × a × 4'],
      ['Diện tích toàn phần', 'Stp = a × a × 6'],
      ['Thể tích', 'V = a × a × a'],
    ],
    notes: ['6 mặt là 6 hình vuông bằng nhau; 12 cạnh bằng nhau.', 'Là hình hộp chữ nhật đặc biệt có ba kích thước bằng nhau.'],
    example: {
      question: 'Hình lập phương có diện tích toàn phần 486 cm².',
      steps: ['Một mặt: 486 : 6 = 81 (cm²) = 9 × 9 → cạnh 9 cm.', 'Sxq = 9 × 9 × 4 = 324 (cm²); V = 9 × 9 × 9 = 729 (cm³).'],
    },
  },
  // ===== Học kỳ 2 =====
  {
    id: 'ti-so-phan-tram',
    title: 'Tỉ số, Tỉ số phần trăm & Bản đồ',
    topicId: 'ti-so-phan-tram',
    tracks: ['hk2'],
    figure: '',
    formulas: [
      ['Tìm tỉ số phần trăm của a và b', '(a : b) × 100%'],
      ['Tìm m% của A', 'A × m : 100'],
      ['Tìm số biết m% của nó bằng B', 'B × 100 : m'],
      ['Tỉ lệ bản đồ 1 : k', 'Độ dài thật = Độ dài bản đồ × k'],
    ],
    notes: [
      'Gửi tiết kiệm: Tiền cả gốc và lãi = Tiền gốc + Tiền lãi.',
      'Giảm giá m%: Giá mới = Giá cũ × (100% − m%).',
      'Khi tính bản đồ luôn đổi về cùng đơn vị (cm → m → km).',
    ],
    example: {
      question: '35 và 80 có tỉ số phần trăm là bao nhiêu?',
      steps: ['35 : 80 = 0,4375 = 43,75%.'],
    },
  },
  {
    id: 'don-vi-the-tich',
    title: 'Số đo thời gian & Thể tích',
    topicId: 'don-vi-thoi-gian',
    tracks: ['hk2'],
    figure: '',
    formulas: [
      ['Đổi đơn vị thể tích', '1 m³ = 1000 dm³ = 1 000 000 cm³'],
      ['Đổi lít', '1 dm³ = 1 lít · 1 m³ = 1000 lít'],
      ['Đổi thời gian', '1 giờ = 60 phút · 1 phút = 60 giây'],
    ],
    notes: [
      'Mỗi đơn vị thể tích liền kề gấp/kém nhau 1000 lần (dịch dấu phẩy 3 chữ số).',
      'Trừ thời gian bị thiếu phút/giây → mượn 1 đơn vị lớn hơn ngay bên trái.',
    ],
    example: {
      question: '45 phút 15 giây − 16 phút 28 giây = ?',
      steps: ['Đổi 45 phút 15 giây = 44 phút 75 giây.', '44 phút 75 giây − 16 phút 28 giây = 28 phút 47 giây.'],
    },
  },
  {
    id: 'hop-chu-nhat-hk2',
    title: 'Hình hộp chữ nhật',
    topicId: 'hinh-khoi-hk2',
    tracks: ['hk2'],
    figure: 'st-hop-chu-nhat',
    formulas: [
      ['Diện tích xung quanh', 'Sxq = (a + b) × 2 × c'],
      ['Diện tích toàn phần', 'Stp = Sxq + a × b × 2'],
      ['Thể tích', 'V = a × b × c'],
    ],
    notes: ['6 mặt đều là hình chữ nhật; 8 đỉnh, 12 cạnh.', 'Bể không nắp hoặc quét vôi tường + trần: chỉ cộng 1 mặt đáy.'],
    example: {
      question: 'Hình hộp chữ nhật dài 8 cm, rộng 7 cm, cao 4 cm.',
      steps: ['Sxq = (8 + 7) × 2 × 4 = 120 (cm²).', 'Stp = 120 + 8 × 7 × 2 = 232 (cm²); V = 224 (cm³).'],
    },
  },
  {
    id: 'lap-phuong-hk2',
    title: 'Hình lập phương',
    topicId: 'hinh-khoi-hk2',
    tracks: ['hk2'],
    figure: 'st-lap-phuong',
    formulas: [
      ['Diện tích xung quanh', 'Sxq = a × a × 4'],
      ['Diện tích toàn phần', 'Stp = a × a × 6'],
      ['Thể tích', 'V = a × a × a'],
    ],
    notes: ['Cạnh gấp k lần → Diện tích gấp k × k lần, Thể tích gấp k × k × k lần.'],
    example: {
      question: 'Hình lập phương có diện tích toàn phần 486 cm².',
      steps: ['Một mặt: 486 : 6 = 81 (cm²) = 9 × 9 → cạnh 9 cm.', 'Sxq = 9 × 9 × 4 = 324 (cm²); V = 9 × 9 × 9 = 729 (cm³).'],
    },
  },
  {
    id: 'chuyen-dong-deu',
    title: 'Toán chuyển động đều',
    topicId: 'chuyen-dong-deu',
    tracks: ['hk2'],
    figure: '',
    formulas: [
      ['Quãng đường', 's = v × t'],
      ['Vận tốc', 'v = s : t'],
      ['Thời gian', 't = s : v'],
      ['Ngược chiều gặp nhau', 't = s : (v₁ + v₂)'],
      ['Cùng chiều đuổi kịp', 't = s : (v₁ − v₂)'],
    ],
    notes: [
      'Ca nô xuôi dòng: v_xuôi = v_thực + v_nước; ngược dòng: v_ngược = v_thực − v_nước.',
      'Chuyển động có nghỉ giữa đường: Thời gian đi thực tế = Tổng thời gian − Thời gian nghỉ.',
    ],
    example: {
      question: 'Ô tô đi 94,5 km với vận tốc 42 km/giờ hết bao lâu?',
      steps: ['t = 94,5 : 42 = 2,25 (giờ) = 2 giờ 15 phút.'],
    },
  },
  // ===== ĐGNL vào lớp 6 =====
  {
    id: 'v6-hinh-thang-dep',
    title: 'Tính chất đẹp của hình thang',
    topicId: 'v6-hinh-hoc',
    tracks: ['vao6'],
    figure: 'v6-thang-cheo',
    formulas: [
      ['Trượt đỉnh song song', 'S_ABD = S_ABM = S_ABC (M nằm trên CD)'],
      ['Hai tam giác bên bằng nhau', 'S_AOD = S_BOC'],
      ['Hệ thức 4 tam giác', 'S_AOD × S_BOC = S_AOB × S_COD'],
      ['Tỉ số đường chéo', 'OA / OC = OB / OD = AB / CD'],
    ],
    notes: [
      'Có đường song song (hình chữ nhật, hình vuông, hình bình hành) là có hình thang ẩn.',
      'Hình cánh hoa trong hình vuông cạnh a: S = 2 × (a × a × 3,14 : 4 − a × a : 2).',
    ],
    example: {
      question: 'Hình thang ABCD có S_AOB = 25 cm², S_COD = 64 cm². Tính S_ABCD.',
      steps: ['a × a = 25 × 64 = 1600 → a = 40 (cm²).', 'S_ABCD = 25 + 40 + 40 + 64 = 169 (cm²).'],
    },
  },
  {
    id: 'v6-so-hoc-quy-luat',
    title: 'Số học, Dãy số & Tổ hợp',
    topicId: 'v6-so-hoc',
    tracks: ['vao6'],
    figure: '',
    formulas: [
      ['Số hạng thứ n (cách đều d)', 'Số đầu + d × (n − 1)'],
      ['Số số hạng dãy cách đều', '(Số cuối − Số đầu) : d + 1'],
      ['Tổng dãy cách đều', '(Số đầu + Số cuối) × Số số hạng : 2'],
      ['Biểu đồ Ven (2 tập A, B)', 'Ít nhất 1 trong 2 = A + B − Chung'],
    ],
    notes: [
      'Thêm/bớt cùng một số ở tử và mẫu phân số → Hiệu (mẫu − tử) không đổi.',
      'Nguyên lý Dirichlet: tính theo trường hợp xấu nhất rồi + 1.',
    ],
    example: {
      question: 'Tìm số hạng thứ 40 của dãy: 2, 5, 8, 11, …',
      steps: ['Khoảng cách d = 3.', 'Số hạng thứ 40: 2 + 3 × (40 − 1) = 119.'],
    },
  },
  {
    id: 'v6-chuyen-dong-nang-cao',
    title: 'Chuyển động & Lời văn nâng cao',
    topicId: 'v6-loi-van',
    tracks: ['vao6'],
    figure: '',
    formulas: [
      ['Đoàn tàu qua cầu dài L', 'Quãng đường = L_cầu + L_tàu'],
      ['Tàu vượt ô tô ngược chiều', 'Quãng đường 2 xe = Khoảng cách + L_tàu'],
      ['Đổi vận tốc', '1 m/giây = 3,6 km/giờ'],
    ],
    notes: [
      'Hai xe xuất phát lệch giờ: tính quãng đường xe đi trước đã đi rồi mới chia tổng/hiệu vận tốc.',
      'Bài toán tuổi: hiệu số tuổi hai người không bao giờ thay đổi.',
    ],
    example: {
      question: 'Tàu (60 km/h) và ô tô (48 km/h) ngược chiều cách nhau 300 m, sau 12 giây tàu vượt qua ô tô.',
      steps: ['Tổng vận tốc: 108 km/h = 30 m/s.', 'Chiều dài tàu: 30 × 12 − 300 = 60 (m).'],
    },
  },
];

function SectionCard({ section, onPractice }: { section: Section; onPractice?: (topicId: TopicId) => void }) {
  const topic = TOPICS.find((t) => t.id === section.topicId)!;
  return (
    <article id={`ct-${section.id}`} className={`flex scroll-mt-32 flex-col rounded-3xl border-2 p-5 ${topic.soft} ${topic.border}`}>
      <h3 className="text-2xl font-extrabold text-slate-800">
        {topic.emoji} {section.title}
      </h3>
      {topic.outOfScope && <span className="chip mt-1 self-start bg-slate-200 text-slate-600">📌 Ngoài phạm vi KT cuối kì I</span>}
      {FIGURES[section.figure] && <Figure svg={FIGURES[section.figure]} className="max-w-[260px]" />}

      <dl className="mt-4 space-y-2">
        {section.formulas.map(([label, formula]) => (
          <div key={label} className="rounded-2xl bg-white px-3 py-2">
            <dt className={`text-xs font-bold uppercase tracking-wide ${topic.text}`}>{label}</dt>
            <dd className="font-display text-lg font-bold text-slate-800">{formula}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
        {section.notes.map((n) => (
          <li key={n} className="flex gap-2">
            <span aria-hidden>💡</span>
            <span>{n}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 rounded-2xl border-2 border-amber-200 bg-amber-50 p-3 text-sm text-slate-700">
        <p className="font-bold text-amber-700">✏️ Ví dụ: {section.example.question}</p>
        {section.example.steps.map((s) => (
          <p key={s} className="mt-1">
            → {s}
          </p>
        ))}
      </div>

      {onPractice && (
          <button onClick={() => onPractice(section.topicId)} className={`btn mt-4 self-start ${topic.btn}`}>
            <Play className="h-4 w-4 fill-current" /> Luyện dạng này
          </button>
      )}
    </article>
  );
}

export default function FormulaBook({ mathTrack, onMathTrack, onPractice, focusTopicId }: Props) {
  const focusTrack = focusTopicId ? topicTrack(TOPICS.find((t) => t.id === focusTopicId)!) : undefined;
  const activeTrack: MathTrack = focusTrack ?? mathTrack ?? 'hk1';
  const filtered = SECTIONS.filter((s) => s.tracks.includes(activeTrack));
  const sections = focusTopicId ? [...filtered].sort((a, b) => Number(b.topicId === focusTopicId) - Number(a.topicId === focusTopicId)) : filtered;
  return (
    <section className="space-y-6">
      {onPractice && (
      <>
      <div className="card relative overflow-hidden bg-gradient-to-br from-lime-100 via-amber-50 to-sky-100 p-6">
        <span className="pointer-events-none absolute right-4 top-4 text-6xl leading-none animate-floaty sm:right-6 sm:top-5 sm:text-7xl" aria-hidden>
          📐
        </span>
        <h1 className="pr-20 text-3xl font-extrabold text-slate-800 sm:text-4xl">Sổ tay công thức</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a key={s.id} href={`#ct-${s.id}`} className="chip bg-white px-3 py-1 text-sm text-slate-600 hover:text-pink-600">
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {onMathTrack && <MathTrackSwitch track={activeTrack} onChange={onMathTrack} />}
      </>
      )}

      {activeTrack !== 'vao6' && (
      <div className="card p-5">
        <h2 className="text-2xl font-bold text-slate-800">📋 Bảng tổng hợp công thức</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="bg-lime-600 text-white">
                <th className="rounded-tl-xl px-3 py-2">Hình</th>
                <th className="px-3 py-2">Chu vi</th>
                <th className="px-3 py-2">Diện tích</th>
                <th className="rounded-tr-xl px-3 py-2">Thể tích</th>
              </tr>
            </thead>
            <tbody>
              {SUMMARY.filter((r) => activeTrack === 'hk1' || !r.shape.includes('📌')).map((r) => (
                <tr key={r.shape} className="odd:bg-lime-50 even:bg-white">
                  <td className="border-b border-lime-100 px-3 py-2 font-bold text-slate-800">
                    {activeTrack === 'hk2' ? r.shape.replace(' 📌', '') : r.shape}
                  </td>
                  <td className="border-b border-lime-100 px-3 py-2">{r.perimeter}</td>
                  <td className="whitespace-pre-line border-b border-lime-100 px-3 py-2">{r.area}</td>
                  <td className="border-b border-lime-100 px-3 py-2">{r.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          a, b: đáy · h: chiều cao · r: bán kính · d: đường kính · lấy π ≈ 3,14.{activeTrack === 'hk1' ? ' · 📌 ngoài phạm vi KT cuối kì I' : ''}
        </p>
      </div>
      )}

      <div className="card border-2 border-amber-200 bg-amber-50 p-5">
        <h2 className="text-2xl font-bold text-slate-800">💡 Lỗi thường gặp cần tránh</h2>
        <ul className="mt-2 space-y-1.5 text-slate-700">
          {MISTAKES.map(([bold, rest]) => (
            <li key={bold} className="flex gap-2">
              <span aria-hidden>⚠️</span>
              <span>
                <b>{bold}</b> {rest}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {sections.map((s) => (
          <SectionCard key={s.id} section={s} onPractice={onPractice} />
        ))}
      </div>
    </section>
  );
}
