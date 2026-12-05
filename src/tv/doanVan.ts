/**
 * Ôn viết đoạn văn theo "Bàn tay đoạn văn" – từ tài liệu "Buổi 22: Ôn tập cuối kì 1 (Đoạn văn)".
 *
 * Mỗi dạng đoạn văn = 5 ngón tay = 5 ý (câu thần chú để đọc thuộc).
 * Mỗi bài mẫu được chia câu và gắn ngón (`f`: 0 = ngón cái … 4 = ngón út); web tự sinh 5 bậc luyện:
 *   1 Nhận diện (câu này thuộc ngón nào) · 2 Sắp xếp · 3 Điền khuyết · 4 Viết theo khung (truyện mới) · 5 Viết lại theo trí nhớ.
 *
 * THÊM BÀI MẪU MỚI: thêm một phần tử vào SAMPLES (id ngắn không dấu, outline, sentences + f, cloze, frameTask).
 * Mã câu sinh ra dạng `vd-<id>-…` – KHÔNG đổi id bài mẫu sau khi đã đưa lên web (thống kê gắn với mã câu).
 */
import type { MCQuestion, OrderQuestion, InputQuestion, Question, SelfQuestion } from '../types';

export type OutlineId = 'cam-xuc' | 'nhan-vat';

export interface Finger {
  emoji: string;
  /** Tên ngón */
  finger: string;
  /** Từ khoá trong câu thần chú */
  key: string;
  /** Mở đoạn / Thân đoạn / Kết đoạn */
  part: string;
  /** Câu ngắn: ngón này viết gì (dùng làm phương án trắc nghiệm) */
  short: string;
  /** Các ý cần có (theo dàn ý tài liệu) */
  points: string[];
  /** Câu mẫu có chỗ trống */
  frames: string[];
}

export interface Outline {
  id: OutlineId;
  name: string;
  chant: string;
  fingers: Finger[];
}

/** Màu từng ngón – viết đủ tên lớp để Tailwind sinh CSS */
export const FINGER_STYLE = [
  { chip: 'bg-rose-100 text-rose-700 border-rose-300', mark: 'bg-rose-100 decoration-rose-400', dot: 'bg-rose-500' },
  { chip: 'bg-sky-100 text-sky-700 border-sky-300', mark: 'bg-sky-100 decoration-sky-400', dot: 'bg-sky-500' },
  { chip: 'bg-amber-100 text-amber-800 border-amber-300', mark: 'bg-amber-100 decoration-amber-400', dot: 'bg-amber-500' },
  { chip: 'bg-violet-100 text-violet-700 border-violet-300', mark: 'bg-violet-100 decoration-violet-400', dot: 'bg-violet-500' },
  { chip: 'bg-emerald-100 text-emerald-700 border-emerald-300', mark: 'bg-emerald-100 decoration-emerald-400', dot: 'bg-emerald-500' },
];

export const OUTLINES: Record<OutlineId, Outline> = {
  'cam-xuc': {
    id: 'cam-xuc',
    name: 'Nêu tình cảm, cảm xúc về một câu chuyện',
    chant: 'Giới – Tóm – Thích – Cảm – Kết',
    fingers: [
      {
        emoji: '👍', finger: 'Ngón cái', key: 'GIỚI', part: 'Mở đoạn',
        short: 'Giới thiệu tên truyện, tác giả + ấn tượng chung',
        points: ['Tên câu chuyện, tên tác giả.', 'Ấn tượng chung: rất thích, đọc lâu rồi mà vẫn nhớ mãi, ấn tượng sâu sắc, ấn tượng khó quên…'],
        frames: ['“……” của tác giả …… là câu chuyện em rất thích / đọc lâu rồi mà vẫn nhớ mãi, vì ……'],
      },
      {
        emoji: '☝️', finger: 'Ngón trỏ', key: 'TÓM', part: 'Thân đoạn',
        short: 'Kể tóm tắt các sự việc chính',
        points: ['Kể tóm tắt nội dung câu chuyện – chỉ kể những sự việc chính.'],
        frames: ['Câu chuyện kể về …… . Khi …… , …… . Cuối cùng, …… .'],
      },
      {
        emoji: '🖕', finger: 'Ngón giữa (dài nhất)', key: 'THÍCH', part: 'Thân đoạn',
        short: 'Điều em thích: nhân vật, tình huống',
        points: [
          'Về một nhân vật: ngoại hình, nội tâm, suy nghĩ, lời nói, hành động…',
          'Về cách xây dựng sự việc, tình huống: hợp lí, giản dị, sâu sắc, kịch tính, hấp dẫn, hết bất ngờ này đến bất ngờ khác…',
        ],
        frames: ['Em thích nhất nhân vật …… vì …… .', 'Đặc biệt, chi tiết …… khiến em thật bất ngờ / thích thú.'],
      },
      {
        emoji: '💍', finger: 'Ngón áp út (đeo nhẫn = tình cảm)', key: 'CẢM', part: 'Thân đoạn',
        short: 'Cảm xúc của em + bài học, điều mới mẻ',
        points: [
          'Với nhân vật: yêu mến, ngưỡng mộ, cảm phục, quý mến.',
          'Với câu chuyện: điều mới mẻ, bài học, ý nghĩa sâu xa, cảm hứng tích cực em nhận được.',
        ],
        frames: ['Em vô cùng yêu mến / cảm phục …… .', 'Câu chuyện giúp em hiểu rằng …… .'],
      },
      {
        emoji: '🤙', finger: 'Ngón út', key: 'KẾT', part: 'Kết đoạn',
        short: 'Khẳng định giá trị + nhấn mạnh cảm xúc',
        points: ['Khẳng định giá trị của câu chuyện.', 'Nhấn mạnh tình cảm, cảm xúc của em.'],
        frames: ['“……” thật sự là một câu chuyện ý nghĩa, để lại trong em ấn tượng khó quên.', 'Em sẽ …… .'],
      },
    ],
  },
  'nhan-vat': {
    id: 'nhan-vat',
    name: 'Giới thiệu nhân vật trong tác phẩm văn học',
    chant: 'Giới – Dáng – Tính – Nghĩa – Kết',
    fingers: [
      {
        emoji: '👍', finger: 'Ngón cái', key: 'GIỚI', part: 'Mở đoạn',
        short: 'Giới thiệu nhân vật, tác phẩm + nhận xét chung',
        points: ['Tên nhân vật + tên tác phẩm.', 'Nhận xét chung về nhân vật (yêu mến, ngưỡng mộ, ấn tượng…).'],
        frames: [
          'Nhân vật chính trong câu chuyện “……” là …… . Đây là nhân vật khiến em vô cùng yêu mến / thích thú / ấn tượng.',
          'Tôi đã đọc câu chuyện “……” có nhân vật …… là nhân vật tôi rất mến mộ / ngưỡng mộ.',
        ],
      },
      {
        emoji: '☝️', finger: 'Ngón trỏ', key: 'DÁNG', part: 'Thân đoạn',
        short: 'Hoàn cảnh, ngoại hình của nhân vật',
        points: ['Hoàn cảnh, ngoại hình (kèm dẫn chứng).'],
        frames: ['Đó là một cô bé / cậu bé có …… (hoàn cảnh, ngoại hình như thế nào).'],
      },
      {
        emoji: '🖕', finger: 'Ngón giữa (dài nhất)', key: 'TÍNH', part: 'Thân đoạn',
        short: 'Tính cách, phẩm chất + dẫn chứng là hành động',
        points: ['Tính cách, phẩm chất 1 – kèm dẫn chứng.', 'Tính cách, phẩm chất 2 – kèm dẫn chứng (nên tìm từ 2 phẩm chất trở lên).'],
        frames: [
          'Thông qua hành động …… , em thấy nhân vật là người có phẩm chất …… .',
          'Hơn thế nữa, cậu bé / cô bé còn …… (phẩm chất 2) thể hiện qua …… (hành động).',
        ],
      },
      {
        emoji: '💍', finger: 'Ngón áp út', key: 'NGHĨA', part: 'Thân đoạn',
        short: 'Ý nghĩa nhân vật: đại diện cho ai, điều gì',
        points: ['Ý nghĩa nhân vật.'],
        frames: ['Nhân vật …… đại diện cho những người tốt bụng / nhân hậu / yêu nước …… .'],
      },
      {
        emoji: '🤙', finger: 'Ngón út', key: 'KẾT', part: 'Kết đoạn',
        short: 'Cảm xúc của em + liên hệ bản thân',
        points: ['Nêu cảm xúc của em về nhân vật.', 'Liên hệ bản thân (nhận thức, hành động).'],
        frames: [
          'Em thực sự yêu quý / cảm mến / khâm phục …… .',
          'Em mong muốn sẽ có người bạn tốt như …… . / Em sẽ noi gương …… để hoàn thiện bản thân mình mỗi ngày.',
        ],
      },
    ],
  },
};

export interface Sample {
  id: string;
  title: string;
  outline: OutlineId;
  source: string;
  /** Các câu của bài mẫu theo thứ tự, `f` = ngón (0–4) */
  sentences: { t: string; f: number }[];
  /** Cụm từ then chốt để điền khuyết: [chỉ số câu, cụm từ, cách viết khác được chấp nhận] */
  cloze: [number, string, string[]?][];
  /** Bài mẫu còn thiếu ý gì so với dàn ý – nhắc bé tự thêm khi viết bài của mình */
  missing: string[];
  /** Bậc 4: viết về truyện khác theo khung */
  frameTask: { story: string; sample: string };
  /**
   * Bậc 6 – Thực hành (có khi tài liệu cho sẵn truyện gốc): đọc truyện (mã bài đọc trong PASSAGES) →
   * lập dàn ý bằng bàn tay (mỗi ngón 1 câu chọn ý) → viết đoạn văn → so với bài mẫu.
   */
  practice?: { passage: string; plan: { f: number; prompt: string; options: string[]; answer: number; explain: string }[] };
}

const SRC = 'Buổi 22 – Ôn tập HK I (Đoạn văn)';

export const SAMPLES: Sample[] = [
  {
    id: 'bst',
    title: 'Bộ sưu tập độc đáo',
    outline: 'cam-xuc',
    source: SRC,
    sentences: [
      { t: '“Bộ sưu tập độc đáo” là một câu chuyện tôi rất thích, vì nó nhẹ nhàng, phù hợp với lứa học trò cuối cấp như chúng tôi.', f: 0 },
      { t: 'Câu chuyện xảy ra ở một lớp học, cũng gần giống như lớp chúng tôi.', f: 1 },
      { t: 'Thầy giáo chủ nhiệm muốn tổ chức một buổi triển lãm để các bạn được thoả sức tự do sáng tạo.', f: 1 },
      { t: 'Mỗi bạn đều có dự định cho mình.', f: 1 },
      { t: 'Riêng bạn gái tên Loan rất lúng túng chưa biết làm gì.', f: 1 },
      { t: 'Ở nhà, Loan để ý thấy bố – vốn là một giáo viên – hay nghe các băng ghi âm.', f: 1 },
      { t: 'Loan đã nảy ra một ý tưởng độc đáo là mượn máy ghi âm của bố để lưu lại giọng nói của các bạn.', f: 1 },
      { t: 'Loan đã thực hiện ý tưởng đó trong sự hồ nghi, thắc mắc và có phần thờ ơ của các bạn.', f: 1 },
      { t: 'Có bạn còn nghĩ đó là một trò đùa.', f: 1 },
      { t: 'Nhưng khi sản phẩm được công bố, ai cũng thích thú và phấn khởi khi được nghe giọng nói tự nhiên của chính mình, với những nội dung không hề chuẩn bị trước.', f: 1 },
      { t: 'Có giọng nói thật thân thương, có giọng nói mềm mại, có giọng thì liến thoắng, hài hước…', f: 1 },
      { t: 'Tất cả đã giúp Loan làm nên một sản phẩm độc đáo và ý nghĩa.', f: 1 },
      { t: 'Câu chuyện khiến tôi thích thú với tất cả các bạn trong lớp học đó.', f: 2 },
      { t: 'Mỗi bạn một vẻ, chẳng ai giống ai, các bạn làm nên một vườn hoa muôn sắc thật đáng yêu.', f: 2 },
      { t: 'Đặc biệt, bạn gái tên Loan – chủ nhân của bộ sưu tập độc đáo – đã để lại trong tôi một ấn tượng khó quên về một bạn gái hiền lành, dễ thương và thông minh.', f: 2 },
      { t: 'Câu chuyện cũng gợi ý cho tôi những điều mới mẻ.', f: 3 },
      { t: 'Tôi nghĩ, mình cũng sẽ làm điều gì đó để lưu lại những kỉ niệm đáng quý của năm học cuối cấp này.', f: 4 },
    ],
    cloze: [
      [0, 'rất thích'],
      [6, 'ý tưởng độc đáo'],
      [11, 'độc đáo và ý nghĩa'],
      [13, 'vườn hoa muôn sắc'],
      [14, 'ấn tượng khó quên'],
      [15, 'những điều mới mẻ', ['điều mới mẻ']],
      [16, 'kỉ niệm đáng quý', ['kỷ niệm đáng quý']],
    ],
    missing: ['Mở đoạn chưa có tên tác giả.', 'Kết đoạn chưa có câu khẳng định giá trị câu chuyện – khi viết, em thêm: “…thật sự là một câu chuyện nhẹ nhàng mà ý nghĩa.”'],
    frameTask: {
      story: 'Vết sẹo',
      sample:
        '👍 “Vết sẹo” là câu chuyện em đọc lâu rồi mà vẫn nhớ mãi, vì nó rất cảm động.\n☝️ Câu chuyện kể về một cậu bé ngượng ngùng vì vết sẹo lớn trên má mẹ. Khi nghe mẹ kể với cô giáo, cậu mới biết mẹ bị bỏng vì liều mình cứu cậu khỏi đám cháy. Cuối cùng, cậu ôm chầm lấy mẹ, nước mắt lưng tròng.\n🖕 Em thích nhất nhân vật người mẹ vì mẹ dũng cảm và thương con vô cùng. Đặc biệt, chi tiết mẹ ghé thân che cho con khiến em thật xúc động.\n💍 Em vô cùng cảm phục người mẹ. Câu chuyện giúp em hiểu rằng không nên đánh giá ai qua vẻ bề ngoài.\n🤙 “Vết sẹo” thật sự là một câu chuyện ý nghĩa, để lại trong em ấn tượng khó quên. Em sẽ luôn yêu thương và biết ơn mẹ.',
    },
  },
  {
    id: 'hct',
    title: 'Sự tích hoa cúc trắng',
    outline: 'cam-xuc',
    source: SRC,
    sentences: [
      { t: 'Mỗi một câu chuyện khơi gợi cho người đọc một cảm xúc khác nhau, riêng em, em đặc biệt yêu thích câu chuyện “Sự tích hoa cúc trắng”.', f: 0 },
      { t: 'Câu chuyện kể về một người con hiếu thảo, hết lòng yêu thương mẹ.', f: 1 },
      { t: 'Khi mẹ mắc bệnh nặng, người con đã không quản gian khó để tìm thầy chữa bệnh cho mẹ.', f: 1 },
      { t: 'Cảm động trước tấm lòng ấy, Đức Phật đã hóa thân thành nhà sư, tặng em một bông hoa trắng có năm cánh và dặn rằng mỗi cánh hoa tượng trưng cho một năm mẹ được sống.', f: 1 },
      { t: 'Vì quá thương mẹ, em đã nghĩ ra cách xé nhỏ từng cánh hoa thành vô số cánh nhỏ để mẹ có thể sống lâu hơn.', f: 1 },
      { t: 'Kết chuyện thật mĩ mãn vì người mẹ đã khoẻ lại và hai mẹ con sống hạnh phúc bên nhau.', f: 1 },
      { t: 'Em vô cùng xúc động và cảm phục trước tình yêu thương mẹ sâu sắc của người con.', f: 3 },
      { t: 'Dù còn nhỏ tuổi, em vẫn rất dũng cảm, không ngại khó khăn, gian khổ để cứu mẹ.', f: 2 },
      { t: 'Đặc biệt, chi tiết người con xé nhỏ những cánh hoa khiến em thực sự bất ngờ.', f: 2 },
      { t: 'Em nghĩ không phải bạn nhỏ nào cũng nhanh trí và bản lĩnh như em bé ấy.', f: 2 },
      { t: 'Câu chuyện còn giúp em hiểu rằng lòng hiếu thảo là tình cảm vô cùng đáng quý, mỗi người cần biết yêu thương, quan tâm và chăm sóc cha mẹ khi còn có thể.', f: 3 },
      { t: 'Em càng thêm yêu mẹ và tự nhủ sẽ luôn ngoan ngoãn, chăm chỉ học tập để mẹ vui lòng.', f: 3 },
      { t: '“Sự tích hoa cúc trắng” thực sự là một câu chuyện cổ tích giàu ý nghĩa, để lại trong em những cảm xúc sâu sắc và bài học đẹp về tình mẫu tử thiêng liêng.', f: 4 },
    ],
    cloze: [
      [0, 'đặc biệt yêu thích'],
      [4, 'xé nhỏ từng cánh hoa'],
      [6, 'xúc động và cảm phục'],
      [8, 'thực sự bất ngờ'],
      [10, 'lòng hiếu thảo'],
      [12, 'giàu ý nghĩa'],
    ],
    missing: ['Mở đoạn chưa nêu tên tác giả (truyện cổ tích – có thể ghi “truyện cổ tích Nhật Bản”).'],
    practice: {
      passage: 'hoa-cuc-trang',
      plan: [
        { f: 0, prompt: 'Câu MỞ ĐOẠN nên viết gì?',
          options: ['Kể ngay chuyện người mẹ bị bệnh nặng.', 'Bài học về lòng hiếu thảo.', 'Tên truyện “Sự tích hoa cúc trắng” (truyện cổ tích Nhật Bản) và em rất yêu thích câu chuyện.', 'Nhà sư nói xong rồi biến mất.'],
          answer: 2, explain: 'Mở đoạn = tên truyện, tác giả + ấn tượng chung (đặc biệt yêu thích, nhớ mãi…).' },
        { f: 1, prompt: 'Khi kể TÓM TẮT, sự việc nào KHÔNG cần đưa vào?',
          options: ['Mẹ ốm nặng, người con đi khắp nơi tìm thầy chữa bệnh.', 'Lời cầu xin khiến trời nghe cũng phải nhỏ lệ, đất nghe cũng cúi mình.', 'Nhà sư tặng bông hoa năm cánh, mỗi cánh là một năm mẹ được sống.', 'Người con xé nhỏ cánh hoa, mẹ khỏi bệnh và sống rất lâu.'],
          answer: 1, explain: 'Tóm tắt chỉ kể SỰ VIỆC CHÍNH. "Trời nghe cũng phải nhỏ lệ…" là chi tiết miêu tả, không phải sự việc chính.' },
        { f: 2, prompt: 'Ở phần THÍCH, chi tiết nào đáng nêu nhất vì “hết sức bất ngờ”?',
          options: ['Hai mẹ con sống trong một ngôi nhà nhỏ.', 'Người con xin vào chùa thắp hương.', 'Người mẹ tần tảo làm lụng nuôi con.', 'Người con xé nhỏ từng cánh hoa thành vô số cánh nhỏ.'],
          answer: 3, explain: 'Chi tiết xé cánh hoa vừa bất ngờ vừa cho thấy người con thương mẹ, nhanh trí – nên chọn để nói "điều em thích".' },
        { f: 3, prompt: 'Ở phần CẢM, em rút ra bài học gì?',
          options: ['Lòng hiếu thảo là tình cảm đáng quý; cần yêu thương, chăm sóc cha mẹ.', 'Nên trồng thật nhiều hoa cúc.', 'Đi xa thì phải mang theo nhiều đồ ăn.', 'Không nên tin lời nhà sư.'],
          answer: 0, explain: 'Cảm xúc với nhân vật (xúc động, cảm phục người con) + bài học về lòng hiếu thảo.' },
        { f: 4, prompt: 'Câu KẾT ĐOẠN nào phù hợp nhất?',
          options: ['Ngày nay, bông hoa đó được gọi là hoa cúc trắng.', 'Người con đi qua bao làng mạc, núi sông.', '“Sự tích hoa cúc trắng” thực sự là một câu chuyện cổ tích giàu ý nghĩa, để lại trong em bài học đẹp về tình mẫu tử.', 'Bông hoa có năm cánh.'],
          answer: 2, explain: 'Kết đoạn = khẳng định giá trị câu chuyện + nhấn mạnh cảm xúc của em.' },
      ],
    },
    frameTask: {
      story: 'Hãy giữ vững ước mơ',
      sample:
        '👍 “Hãy giữ vững ước mơ” là câu chuyện em rất thích, vì nó cho em thêm niềm tin vào ước mơ.\n☝️ Câu chuyện kể về một cậu bé nhà nghèo đã dũng cảm cứu con trai nhà quý tộc. Khi được hỏi về ước mơ, cậu ước được đi học để trở thành bác sĩ. Cuối cùng, nhờ nhà quý tộc giúp đỡ, cậu trở thành bác sĩ A-lếch-xan-đơ Fle-minh tìm ra thuốc pe-ni-xi-lin.\n🖕 Em thích nhất nhân vật cậu bé vì cậu dũng cảm và có ước mơ đẹp. Đặc biệt, chi tiết cậu bé nhà nghèo trở thành ân nhân của cả nhân loại khiến em thật bất ngờ.\n💍 Em vô cùng cảm phục cậu bé. Câu chuyện giúp em hiểu rằng dù khó khăn, ta vẫn phải giữ vững ước mơ.\n🤙 “Hãy giữ vững ước mơ” thật sự là một câu chuyện ý nghĩa. Em sẽ chăm chỉ học tập để thực hiện ước mơ của mình.',
    },
  },
  {
    id: 'tg',
    title: 'Thánh Gióng',
    outline: 'nhan-vat',
    source: SRC,
    sentences: [
      { t: 'Trong kho tàng truyền thuyết dân gian Việt Nam, nhân vật Thánh Gióng trong truyện “Thánh Gióng” luôn khiến tôi ngưỡng mộ và tự hào.', f: 0 },
      { t: 'Đây là một hình tượng kì vĩ, tượng trưng cho sức mạnh, lòng yêu nước và tinh thần bất khuất của dân tộc ta.', f: 0 },
      { t: 'Ban đầu, Gióng có sự ra đời khác thường, mẹ Thánh Gióng ướm thử chân vào vết chân lạ rồi mang thai 12 tháng sinh ra cậu, lên ba tuổi mà cậu vẫn chưa biết nói, biết cười, biết đi.', f: 1 },
      { t: 'Nhưng khi nghe sứ giả của vua đi tìm người cứu nước, Gióng bỗng cất tiếng xin vũ khí bằng sắt để ra trận.', f: 2 },
      { t: 'Kể từ đó, cậu lớn nhanh như thổi, ăn bao nhiêu cũng không đủ, áo mặc vừa hôm trước hôm sau đã chật.', f: 1 },
      { t: 'Được nhà vua ban cho ngựa sắt, roi sắt, áo giáp sắt, Gióng liền khoác vào người, cưỡi ngựa ra chiến trường.', f: 2 },
      { t: 'Hình ảnh Gióng vươn vai thành tráng sĩ, ngựa phun lửa, roi vung lên quét sạch giặc Ân khiến tôi vô cùng khâm phục.', f: 2 },
      { t: 'Khi roi sắt gãy, Gióng nhanh trí nhổ bụi tre ven đường đánh tiếp, khiến quân giặc khiếp đảm tan tác.', f: 2 },
      { t: 'Giặc Ân đại bại, đất nước sạch bóng quân thù.', f: 2 },
      { t: 'Điều khiến tôi càng kính phục hơn là sau chiến thắng, Gióng không nhận thưởng, không cầu danh lợi.', f: 2 },
      { t: 'Chàng cưỡi ngựa sắt bay thẳng về trời, để lại hình tượng bất tử trong lòng nhân dân.', f: 2 },
      { t: 'Thánh Gióng là biểu tượng rực rỡ của tinh thần yêu nước, sức mạnh quật cường và khát vọng độc lập dân tộc.', f: 3 },
      { t: 'Nhân vật đã cho tôi bài học: mỗi khi Tổ quốc gặp nguy nan, người dân Việt Nam luôn biết đoàn kết, vùng lên mạnh mẽ để bảo vệ quê hương.', f: 4 },
    ],
    cloze: [
      [0, 'ngưỡng mộ và tự hào'],
      [2, 'ra đời khác thường'],
      [6, 'vô cùng khâm phục'],
      [7, 'nhanh trí'],
      [9, 'không cầu danh lợi'],
      [11, 'tinh thần yêu nước'],
      [12, 'đoàn kết'],
    ],
    missing: ['Kết đoạn mới nêu bài học, chưa có câu cảm xúc của em và việc em sẽ làm – khi viết, em thêm: “Em thực sự khâm phục Thánh Gióng. Em sẽ chăm học, rèn luyện để sau này góp sức bảo vệ quê hương.”'],
    frameTask: {
      story: 'Bông sen trong giếng ngọc (Mạc Đĩnh Chi)',
      sample:
        '👍 Nhân vật chính trong câu chuyện “Bông sen trong giếng ngọc” là Mạc Đĩnh Chi. Đây là nhân vật khiến em vô cùng ngưỡng mộ.\n☝️ Đó là một cậu bé có ngoại hình đen đủi, xấu xí và nhà rất nghèo.\n🖕 Thông qua hành động đứng ngoài lớp nghe giảng, bắt đom đóm bỏ vào vỏ trứng để học bài, em thấy nhân vật là người có phẩm chất ham học, vượt khó. Hơn thế nữa, cậu còn có ý chí không nản lòng, thể hiện qua việc làm bài phú “Bông sen trong giếng ngọc” dâng vua khi bị chê xấu xí.\n💍 Nhân vật Mạc Đĩnh Chi đại diện cho những người tài giỏi, có ý chí vươn lên.\n🤙 Em thực sự khâm phục Mạc Đĩnh Chi. Em sẽ noi gương ông để chăm chỉ học tập, hoàn thiện bản thân mình mỗi ngày.',
    },
  },
];

export const SAMPLE_MAP: Record<string, Sample> = Object.fromEntries(SAMPLES.map((s) => [s.id, s]));

export const LEVELS = [
  { n: 1, emoji: '🔍', name: 'Nhận diện' },
  { n: 2, emoji: '🧩', name: 'Sắp xếp' },
  { n: 3, emoji: '✏️', name: 'Điền khuyết' },
  { n: 4, emoji: '🖐️', name: 'Viết theo khung' },
  { n: 5, emoji: '🧠', name: 'Viết theo trí nhớ' },
  { n: 6, emoji: '📖', name: 'Thực hành' },
] as const;

const TOPIC = 'tv-doan-van' as const;

const fingerLabel = (o: Outline, f: number) => `${o.fingers[f].emoji} ${o.fingers[f].key} – ${o.fingers[f].short}`;

function mc(id: string, prompt: string, options: string[], answer: number, explanation: string, source: string): MCQuestion {
  // Giữ nguyên thứ tự 5 ngón (không xáo) – thứ tự chính là điều bé cần nhớ
  return { id, topicId: TOPIC, type: 'mc', prompt, options, answer, explanation, source, points: 0.5 };
}

/** Bài mẫu viết liền thành đoạn văn */
export const sampleText = (s: Sample) => s.sentences.map((x) => x.t).join(' ');

/** Gom các câu liền nhau cùng ngón thành từng khúc */
function chunks(s: Sample): { f: number; text: string }[] {
  const out: { f: number; text: string }[] = [];
  for (const x of s.sentences) {
    const last = out[out.length - 1];
    if (last && last.f === x.f) last.text += ' ' + x.t;
    else out.push({ f: x.f, text: x.t });
  }
  return out;
}

const cut = (t: string, max = 70) => (t.length > max ? t.slice(0, max).replace(/\s+\S*$/, '') + '…' : t);

function buildSampleQuestions(s: Sample): { questions: Question[]; levels: Record<number, string[]> } {
  const o = OUTLINES[s.outline];
  const opts = o.fingers.map((_, i) => fingerLabel(o, i));
  const q: Question[] = [];
  const levels: Record<number, string[]> = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };

  // Bậc 1 – Nhận diện từng câu
  s.sentences.forEach((x, i) => {
    const f = o.fingers[x.f];
    const id = `vd-${s.id}-n${i + 1}`;
    q.push(mc(id, `Bài mẫu “${s.title}” – câu ${i + 1}/${s.sentences.length}:\n“${x.t}”\n\nCâu này thuộc ngón nào trong bàn tay đoạn văn?`, opts, x.f,
      `${f.emoji} ${f.finger} – ${f.key} (${f.part}): ${f.short}.\nCâu thần chú: ${o.chant}.`, s.source));
    levels[1].push(id);
  });

  // Bậc 2 – Sắp xếp các khúc theo đúng thứ tự bài mẫu, rồi các sự việc của phần tóm tắt / dẫn chứng
  const ck = chunks(s);
  const items = ck.map((c) => `${o.fingers[c.f].emoji} ${cut(c.text)}`);
  if (new Set(items).size === items.length) {
    const id = `vd-${s.id}-x1`;
    q.push({ id, topicId: TOPIC, type: 'order', prompt: `Sắp xếp các phần của bài mẫu “${s.title}” theo đúng thứ tự.`, items,
      explanation: `Thứ tự theo bàn tay: ${o.chant}.`, source: s.source, points: 1 } as OrderQuestion);
    levels[2].push(id);
  }
  const body = s.sentences.filter((x) => x.f === (s.outline === 'cam-xuc' ? 1 : 2)).map((x) => cut(x.t, 90));
  if (body.length >= 3) {
    const id = `vd-${s.id}-x2`;
    const part = o.fingers[s.outline === 'cam-xuc' ? 1 : 2];
    q.push({ id, topicId: TOPIC, type: 'order', prompt: `Phần ${part.emoji} ${part.key} của bài mẫu “${s.title}”: sắp xếp các câu theo đúng thứ tự.`, items: body.slice(0, 8),
      explanation: 'Các sự việc kể theo thứ tự xảy ra trong câu chuyện: trước → sau.', source: s.source, points: 1 } as OrderQuestion);
    levels[2].push(id);
  }

  // Bậc 3 – Điền khuyết cụm từ then chốt
  s.cloze.forEach(([i, phrase, alts], k) => {
    const x = s.sentences[i];
    const f = o.fingers[x.f];
    const id = `vd-${s.id}-c${k + 1}`;
    q.push({ id, topicId: TOPIC, type: 'input', prompt: `${f.emoji} ${f.key} – Điền từ ngữ còn thiếu (bài mẫu “${s.title}”):\n“${x.t.replace(phrase, '……')}”`,
      answers: [phrase, ...(alts ?? [])], explanation: `Câu đầy đủ: “${x.t}”`, source: s.source, points: 0.5 } as InputQuestion);
    levels[3].push(id);
  });

  // Bậc 4 – Viết theo khung về truyện khác
  {
    const id = `vd-${s.id}-k`;
    const frames = o.fingers.map((f) => `${f.emoji} ${f.key}: ${f.frames[0]}`).join('\n');
    q.push({ id, topicId: TOPIC, type: 'self', points: 2, source: s.source,
      prompt: `Dựa vào cách viết của bài mẫu “${s.title}”, em hãy viết đoạn văn ${o.name.toLowerCase()} “${s.frameTask.story}”.\nDùng khung câu của 5 ngón:\n${frames}`,
      sampleAnswer: s.frameTask.sample,
      explanation: `Tự chấm – mỗi ngón 1 ý:\n${o.fingers.map((f) => `☐ ${f.emoji} ${f.key}: ${f.short}`).join('\n')}\nĐủ 5/5 ngón → bấm "Đúng / đủ ý".` } as SelfQuestion);
    levels[4].push(id);
  }

  // Bậc 5 – Viết lại bài mẫu theo trí nhớ
  {
    const id = `vd-${s.id}-t`;
    q.push({ id, topicId: TOPIC, type: 'self', points: 2, source: s.source,
      prompt: `Gấp sách lại! Em hãy viết lại đoạn văn mẫu “${s.title}” theo trí nhớ (không cần đúng từng chữ, nhưng phải đủ 5 ngón: ${o.chant}).`,
      sampleAnswer: o.fingers.map((f, i) => `${f.emoji} ${s.sentences.filter((x) => x.f === i).map((x) => x.t).join(' ')}`).join('\n'),
      explanation: `Tự chấm:\n${o.fingers.map((f) => `☐ ${f.emoji} ${f.key}: ${f.short}`).join('\n')}\n☐ Nhớ được các cụm từ hay: ${s.cloze.map((c) => `“${c[1]}”`).join(', ')}.\n${s.missing.length ? 'Lưu ý: ' + s.missing.join(' ') : ''}` } as SelfQuestion);
    levels[5].push(id);
  }

  // Bậc 6 – Thực hành: đọc truyện → lập dàn ý → viết → so với bài mẫu
  if (s.practice) {
    const { passage, plan } = s.practice;
    plan.forEach((p, k) => {
      const f = o.fingers[p.f];
      const id = `vd-${s.id}-p${k + 1}`;
      q.push({ ...mc(id, `Đọc truyện rồi lập dàn ý bằng bàn tay.\n${f.emoji} ${f.key} (${f.part}) – ${p.prompt}`, p.options, p.answer, p.explain, s.source), passage });
      levels[6].push(id);
    });
    const id = `vd-${s.id}-pw`;
    q.push({ id, topicId: TOPIC, type: 'self', points: 2, source: s.source, passage,
      prompt: `Em hãy viết đoạn văn ${o.name.toLowerCase()} “${s.title}” theo dàn ý em vừa lập (${o.chant}). Viết xong, bấm “Xem đáp án mẫu” để so với bài mẫu.`,
      sampleAnswer: o.fingers.map((f, i) => `${f.emoji} ${s.sentences.filter((x) => x.f === i).map((x) => x.t).join(' ')}`).join('\n'),
      explanation: `So bài của em với bài mẫu theo từng ngón:\n${o.fingers.map((f) => `☐ ${f.emoji} ${f.key}: ${f.short}`).join('\n')}\nĐủ 5/5 ngón → bấm "Đúng / đủ ý".` } as SelfQuestion);
    levels[6].push(id);
  }
  return { questions: q, levels };
}

const BUILT = SAMPLES.map((s) => ({ id: s.id, ...buildSampleQuestions(s) }));

/** Mã câu của từng bậc của từng bài mẫu */
export const LEVEL_IDS: Record<string, Record<number, string[]>> = Object.fromEntries(BUILT.map((b) => [b.id, b.levels]));

// ---------- Khởi động dàn ý (ôn nhắc giãn dần) ----------
function warmupQuestions(): Question[] {
  const out: Question[] = [];
  for (const o of Object.values(OUTLINES)) {
    const code = o.id === 'cam-xuc' ? 'cx' : 'nv';
    const shorts = o.fingers.map((f) => f.short);
    const fingers = o.fingers.map((f) => `${f.emoji} ${f.finger}`);
    o.fingers.forEach((f, i) => {
      out.push(mc(`vd-k-${code}${i + 1}`, `Đoạn văn ${o.name.toLowerCase()}:\n${f.emoji} ${f.finger} (${f.key}) là ý gì?`, shorts, i,
        `${f.emoji} ${f.key} – ${f.part}: ${f.points.join(' ')}\nCâu thần chú: ${o.chant}.`, SRC));
      out.push(mc(`vd-k-${code}${i + 6}`, `Đoạn văn ${o.name.toLowerCase()}:\nÝ “${f.short}” là ngón nào?`, fingers, i,
        `${f.emoji} ${f.finger} – ${f.key}. Câu thần chú: ${o.chant}.`, SRC));
    });
  }
  return out;
}

export const WARMUP_QUESTIONS = warmupQuestions();

/** Mọi câu sinh ra từ phần ôn đoạn văn – được gộp vào ngân hàng Tiếng Việt */
export const WRITING_QUESTIONS: Question[] = [...BUILT.flatMap((b) => b.questions), ...WARMUP_QUESTIONS];
