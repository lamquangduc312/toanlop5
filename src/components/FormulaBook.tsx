import { Play } from 'lucide-react';
import { FIGURES } from '../figures';
import { TOPICS } from '../mockData';
import type { TopicId } from '../types';
import { Figure } from './QuestionCard';

interface Props {
  /** Không truyền = đang xem trong cửa sổ nổi giữa lúc luyện bài → ẩn phần đầu và nút "Luyện dạng này" */
  onPractice?: (topicId: TopicId) => void;
  /** Đưa phần công thức của chủ đề đang luyện lên đầu */
  focusTopicId?: TopicId;
}

interface Section {
  id: string;
  title: string;
  topicId: TopicId;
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

export default function FormulaBook({ onPractice, focusTopicId }: Props) {
  const sections = focusTopicId ? [...SECTIONS].sort((a, b) => Number(b.topicId === focusTopicId) - Number(a.topicId === focusTopicId)) : SECTIONS;
  return (
    <section className="space-y-6">
      {onPractice && (
      <div className="card relative overflow-hidden bg-gradient-to-br from-lime-100 via-amber-50 to-sky-100 p-6">
        <span className="pointer-events-none absolute right-4 top-4 text-6xl leading-none animate-floaty sm:right-6 sm:top-5 sm:text-7xl" aria-hidden>
          📐
        </span>
        <h1 className="pr-20 text-3xl font-extrabold text-slate-800 sm:text-4xl">Sổ tay công thức</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#ct-${s.id}`} className="chip bg-white px-3 py-1 text-sm text-slate-600 hover:text-pink-600">
              {s.title}
            </a>
          ))}
        </div>
      </div>

      )}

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
              {SUMMARY.map((r) => (
                <tr key={r.shape} className="odd:bg-lime-50 even:bg-white">
                  <td className="border-b border-lime-100 px-3 py-2 font-bold text-slate-800">
                    {r.shape}
                  </td>
                  <td className="border-b border-lime-100 px-3 py-2">{r.perimeter}</td>
                  <td className="whitespace-pre-line border-b border-lime-100 px-3 py-2">{r.area}</td>
                  <td className="border-b border-lime-100 px-3 py-2">{r.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">a, b: đáy · h: chiều cao · r: bán kính · d: đường kính · lấy π ≈ 3,14. · 📌 ngoài phạm vi KT cuối kì I</p>
      </div>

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
