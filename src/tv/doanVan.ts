/**
 * Ôn viết đoạn văn – từ tài liệu "Buổi 22: Ôn tập cuối kì 1 (Đoạn văn)".
 * Trọng tâm: nhớ DÀN Ý (5 ý theo thứ tự) – NỘI DUNG cần có của từng ý – MẪU CÂU; rồi học bài văn mẫu và làm bài thực hành.
 * (Không dùng hình ảnh "bàn tay / ngón tay" trên giao diện – phụ huynh yêu cầu bé nhớ nội dung, không nhớ hình.)
 *
 * Mỗi bài mẫu được chia câu và gắn ý (`f`: 0 = ý 1 … 4 = ý 5). Web tự sinh:
 *   Học bài mẫu: 1 Nhận diện (câu thuộc ý nào) · 2 Sắp xếp · 3 Điền khuyết · 5 Viết lại theo trí nhớ.
 *   Bài thực hành: 4 Viết theo mẫu câu về truyện khác (`frameTask`) · 6 Đọc truyện → lập dàn ý → viết (`practice`).
 *
 * THÊM BÀI MẪU: thêm một phần tử vào SAMPLES (id ngắn không dấu, outline, sentences + f, cloze, frameTask / practice / fixes nếu có).
 * THÊM BÀI THỰC HÀNH (không có bài mẫu đi kèm): thêm vào PRACTICES (truyện đọc trong PASSAGES – src/tv/viet.ts).
 * Mã câu dạng `vd-<id>-…` / `vd-th-<id>-…` – KHÔNG đổi id sau khi đã đưa lên web (thống kê gắn với mã câu).
 */
import type { MCQuestion, OrderQuestion, InputQuestion, Question, SelfQuestion } from '../types';

export type OutlineId = 'cam-xuc' | 'nhan-vat' | 'bai-tho' | 'ta-nguoi' | 'su-viec' | 'tan-thanh' | 'phan-doi';

/** Một ý trong dàn ý */
export interface OutlinePart {
  /** Tên ý, vd "Giới thiệu câu chuyện" */
  title: string;
  /** Từ khoá ngắn để đọc thuộc thứ tự ý */
  key: string;
  /** Mở đoạn / Thân đoạn / Kết đoạn */
  part: string;
  /** Câu ngắn: ý này viết gì (dùng làm phương án trắc nghiệm) */
  short: string;
  /** Các ý cần có (theo dàn ý tài liệu) */
  points: string[];
  /** Câu mẫu có chỗ trống */
  frames: string[];
}

export interface Outline {
  id: OutlineId;
  name: string;
  /** Thứ tự từ khoá các ý, vd "Giới – Tóm – Thích – Cảm – Kết" */
  chant: string;
  parts: OutlinePart[];
}

/** Màu từng ý (1–5) – viết đủ tên lớp để Tailwind sinh CSS */
export const PART_STYLE = [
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
    parts: [
      {
        title: 'Giới thiệu câu chuyện', key: 'Giới', part: 'Mở đoạn',
        short: 'Giới thiệu tên truyện, tác giả + ấn tượng chung',
        points: ['Tên câu chuyện, tên tác giả.', 'Ấn tượng chung: rất thích, đọc lâu rồi mà vẫn nhớ mãi, ấn tượng sâu sắc, ấn tượng khó quên…'],
        frames: ['“……” của tác giả …… là câu chuyện em rất thích / đọc lâu rồi mà vẫn nhớ mãi, vì ……'],
      },
      {
        title: 'Tóm tắt nội dung', key: 'Tóm', part: 'Thân đoạn',
        short: 'Kể tóm tắt các sự việc chính',
        points: ['Kể tóm tắt nội dung câu chuyện – chỉ kể những sự việc chính.'],
        frames: ['Câu chuyện kể về …… . Khi …… , …… . Cuối cùng, …… .'],
      },
      {
        title: 'Điều em thích', key: 'Thích', part: 'Thân đoạn',
        short: 'Điều em thích: nhân vật, tình huống',
        points: [
          'Về một nhân vật: ngoại hình, nội tâm, suy nghĩ, lời nói, hành động…',
          'Về cách xây dựng sự việc, tình huống: hợp lí, giản dị, sâu sắc, kịch tính, hấp dẫn, hết bất ngờ này đến bất ngờ khác…',
        ],
        frames: ['Em thích nhất nhân vật …… vì …… .', 'Đặc biệt, chi tiết …… khiến em thật bất ngờ / thích thú.'],
      },
      {
        title: 'Cảm xúc và bài học', key: 'Cảm', part: 'Thân đoạn',
        short: 'Cảm xúc của em + bài học, điều mới mẻ',
        points: [
          'Với nhân vật: yêu mến, ngưỡng mộ, cảm phục, quý mến.',
          'Với câu chuyện: điều mới mẻ, bài học, ý nghĩa sâu xa, cảm hứng tích cực em nhận được.',
        ],
        frames: ['Em vô cùng yêu mến / cảm phục …… .', 'Câu chuyện giúp em hiểu rằng …… .'],
      },
      {
        title: 'Khẳng định giá trị', key: 'Kết', part: 'Kết đoạn',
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
    parts: [
      {
        title: 'Giới thiệu nhân vật', key: 'Giới', part: 'Mở đoạn',
        short: 'Giới thiệu nhân vật, tác phẩm + nhận xét chung',
        points: ['Tên nhân vật + tên tác phẩm.', 'Nhận xét chung về nhân vật (yêu mến, ngưỡng mộ, ấn tượng…).'],
        frames: [
          'Nhân vật chính trong câu chuyện “……” là …… . Đây là nhân vật khiến em vô cùng yêu mến / thích thú / ấn tượng.',
          'Tôi đã đọc câu chuyện “……” có nhân vật …… là nhân vật tôi rất mến mộ / ngưỡng mộ.',
        ],
      },
      {
        title: 'Hoàn cảnh, ngoại hình', key: 'Dáng', part: 'Thân đoạn',
        short: 'Hoàn cảnh, ngoại hình của nhân vật',
        points: ['Hoàn cảnh, ngoại hình (kèm dẫn chứng).'],
        frames: ['Đó là một cô bé / cậu bé có …… (hoàn cảnh, ngoại hình như thế nào).'],
      },
      {
        title: 'Tính cách, phẩm chất', key: 'Tính', part: 'Thân đoạn',
        short: 'Tính cách, phẩm chất + dẫn chứng là hành động',
        points: ['Tính cách, phẩm chất 1 – kèm dẫn chứng.', 'Tính cách, phẩm chất 2 – kèm dẫn chứng (nên tìm từ 2 phẩm chất trở lên).'],
        frames: [
          'Thông qua hành động …… , em thấy nhân vật là người có phẩm chất …… .',
          'Hơn thế nữa, cậu bé / cô bé còn …… (phẩm chất 2) thể hiện qua …… (hành động).',
        ],
      },
      {
        title: 'Ý nghĩa nhân vật', key: 'Nghĩa', part: 'Thân đoạn',
        short: 'Ý nghĩa nhân vật: đại diện cho ai, điều gì',
        points: ['Ý nghĩa nhân vật.'],
        frames: ['Nhân vật …… đại diện cho những người tốt bụng / nhân hậu / yêu nước …… .'],
      },
      {
        title: 'Cảm xúc và liên hệ bản thân', key: 'Kết', part: 'Kết đoạn',
        short: 'Cảm xúc của em + liên hệ bản thân',
        points: ['Nêu cảm xúc của em về nhân vật.', 'Liên hệ bản thân (nhận thức, hành động).'],
        frames: [
          'Em thực sự yêu quý / cảm mến / khâm phục …… .',
          'Em mong muốn sẽ có người bạn tốt như …… . / Em sẽ noi gương …… để hoàn thiện bản thân mình mỗi ngày.',
        ],
      },
    ],
  },
  'bai-tho': {
    id: 'bai-tho',
    name: 'Nêu tình cảm, cảm xúc về một bài thơ',
    chant: 'Giới – Nội – Hình – Cảm – Kết',
    parts: [
      {
        title: 'Giới thiệu bài thơ', key: 'Giới', part: 'Mở đoạn',
        short: 'Giới thiệu tên bài thơ, tác giả + ấn tượng chung',
        points: ['Tên bài thơ, tên tác giả.', 'Ấn tượng chung – có thể mở đầu bằng một hình ảnh đẹp trong bài thơ.'],
        frames: ['Hình ảnh …… trong bài thơ “……” của tác giả …… đã để lại trong em …… .'],
      },
      {
        title: 'Nội dung bài thơ', key: 'Nội', part: 'Thân đoạn',
        short: 'Bài thơ viết về ai, về điều gì',
        points: ['Nói ngắn gọn bài thơ viết về ai, về điều gì.'],
        frames: ['Bài thơ mở ra trước mắt em …… , nơi …… .'],
      },
      {
        title: 'Câu thơ, hình ảnh em thích', key: 'Hình', part: 'Thân đoạn',
        short: 'Câu thơ, hình ảnh em thích + vì sao',
        points: ['Chép 1–2 câu thơ em thích nhất.', 'Hình ảnh đẹp về nhân vật trong bài thơ và vì sao em thích.'],
        frames: ['Em thích nhất câu thơ: “……”, vì …… .', 'Hình ảnh …… khiến em vô cùng cảm động.', 'Bên cạnh đó, em càng cảm phục …… .'],
      },
      {
        title: 'Cảm xúc và bài học', key: 'Cảm', part: 'Thân đoạn',
        short: 'Cảm xúc của em + ý nghĩa tên bài, bài học',
        points: ['Cảm xúc: thương, cảm phục, khâm phục…', 'Ý nghĩa tên bài thơ, bài học em nhận được.'],
        frames: ['Đọc bài thơ, em như …… .', 'Bài thơ giúp em hiểu rằng …… .'],
      },
      {
        title: 'Khẳng định giá trị', key: 'Kết', part: 'Kết đoạn',
        short: 'Khẳng định giá trị + liên hệ bản thân',
        points: ['Khẳng định giá trị của bài thơ.', 'Nhấn mạnh cảm xúc và liên hệ bản thân.'],
        frames: ['“……” thực sự là một bài thơ giàu ý nghĩa, …… .', 'Em tự nhủ sẽ …… .'],
      },
    ],
  },
  'ta-nguoi': {
    id: 'ta-nguoi',
    name: 'HK2: Bài văn tả người (thân, thầy cô, bạn bè)',
    chant: 'Giới – Dáng – Tính – Hoạt – Kết',
    parts: [
      {
        title: 'Giới thiệu người được tả', key: 'Giới', part: 'Mở bài',
        short: 'Giới thiệu tên, mối quan hệ + ấn tượng chung',
        points: ['Nêu tên, mối quan hệ của em với người đó (trực tiếp hoặc gián tiếp).', 'Ấn tượng ban đầu hoặc tình cảm chung của em.'],
        frames: ['Trong những năm tháng tiểu học, người để lại trong em nhiều ấn tượng sâu sắc nhất là …… .'],
      },
      {
        title: 'Ngoại hình tiêu biểu', key: 'Dáng', part: 'Thân bài',
        short: 'Tả vóc dáng, khuôn mặt, mái tóc, ánh mắt, nụ cười',
        points: ['Tả bao quát: tuổi tác, vóc dáng, trang phục.', 'Tả chi tiết nổi bật: khuôn mặt, đôi mắt, mái tóc, nụ cười, bàn tay… (có hình ảnh so sánh).'],
        frames: ['…… có dáng người …… . Nổi bật trên khuôn mặt …… là đôi mắt …… và nụ cười …… .'],
      },
      {
        title: 'Tính tình, phẩm chất', key: 'Tính', part: 'Thân bài',
        short: 'Nêu tính nết, cách cư xử + dẫn chứng cụ thể',
        points: ['Nêu 1–2 nét tính cách nổi bật (hiền hậu, tận tâm, hoà đồng, chăm chỉ…).', 'Gắn với giọng nói, cử chỉ, cách đối xử với mọi người.'],
        frames: ['Không chỉ …… , …… còn rất …… . Giọng nói của …… lúc nào cũng …… .'],
      },
      {
        title: 'Hoạt động, kỉ niệm gắn bó', key: 'Hoạt', part: 'Thân bài',
        short: 'Kể việc làm thường ngày hoặc một kỉ niệm đáng nhớ',
        points: ['Tả người đó trong một hoạt động quen thuộc (giảng bài, nấu ăn, học nhóm…).', 'Kể ngắn một kỉ niệm khiến em nhớ mãi.'],
        frames: ['Em nhớ nhất lần …… . Lúc ấy, …… đã …… khiến em vô cùng xúc động.'],
      },
      {
        title: 'Tình cảm và lời chúc', key: 'Kết', part: 'Kết bài',
        short: 'Nêu tình cảm sâu sắc + lời hứa hoặc lời chúc',
        points: ['Khẳng định tình cảm yêu quý, biết ơn.', 'Lời hứa hoặc lời chúc tốt đẹp (kết bài mở rộng).'],
        frames: ['Em vô cùng yêu quý và biết ơn …… . Em tự hứa sẽ …… để …… luôn vui lòng.'],
      },
    ],
  },
  'su-viec': {
    id: 'su-viec',
    name: 'HK2: Nêu tình cảm, cảm xúc về một sự việc',
    chant: 'Giới – Diễn – Ấn – Cảm – Kết',
    parts: [
      {
        title: 'Giới thiệu sự việc', key: 'Giới', part: 'Mở đoạn',
        short: 'Giới thiệu tên sự việc, thời gian, địa điểm + cảm xúc chung',
        points: ['Nêu tên sự việc (lễ hội, ngày khai giảng, hội khoẻ, chuyến tham quan…).', 'Thời gian, địa điểm và cảm xúc chung (háo hức, tự hào, khó quên).'],
        frames: ['Một trong những sự việc để lại trong em nhiều cảm xúc đẹp nhất là …… được tổ chức vào …… .'],
      },
      {
        title: 'Diễn biến chính', key: 'Diễn', part: 'Thân đoạn',
        short: 'Kể ngắn gọn quang cảnh và các hoạt động chính',
        points: ['Không khí chung (rộn ràng, náo nhiệt, trang nghiêm…).', 'Những hoạt động tiêu biểu diễn ra trong sự việc.'],
        frames: ['Ngay từ sáng sớm, không khí đã …… . Lần lượt diễn ra các hoạt động như …… .'],
      },
      {
        title: 'Chi tiết ấn tượng nhất', key: 'Ấn', part: 'Thân đoạn',
        short: 'Tập trung kể kĩ 1 khoảnh khắc khiến em nhớ nhất',
        points: ['Chọn 1 khoảnh khắc, hình ảnh hoặc âm thanh nổi bật nhất.', 'Miêu tả hành động, biểu cảm của mọi người lúc đó.'],
        frames: ['Ấn tượng nhất với em là khoảnh khắc …… . Khi đó, ai nấy đều …… .'],
      },
      {
        title: 'Tình cảm, cảm xúc', key: 'Cảm', part: 'Thân đoạn',
        short: 'Nêu rõ cảm xúc của em và ý nghĩa của sự việc',
        points: ['Bày tỏ cảm xúc chân thật (vui sướng, hồi hộp, tự hào, gắn kết…).', 'Sự việc mang lại bài học hoặc niềm vui gì cho em.'],
        frames: ['Tham gia sự việc ấy, em cảm thấy vô cùng …… . Em thêm hiểu ý nghĩa của …… .'],
      },
      {
        title: 'Khẳng định và mong muốn', key: 'Kết', part: 'Kết đoạn',
        short: 'Khẳng định kỉ niệm đẹp + mong muốn cho lần sau',
        points: ['Khẳng định đó là kỉ niệm khó quên.', 'Bày tỏ mong ước được tham gia nhiều hoạt động bổ ích như thế.'],
        frames: ['…… thật sự là một kỉ niệm đẹp không thể nào quên, em mong nhà trường sẽ tổ chức thêm nhiều hoạt động ý nghĩa như vậy.'],
      },
    ],
  },
  'tan-thanh': {
    id: 'tan-thanh',
    name: 'HK2: Nêu ý kiến tán thành một sự việc, hiện tượng',
    chant: 'Nêu – Lí 1 – Lí 2 – Dẫn – Kết',
    parts: [
      {
        title: 'Nêu ý kiến tán thành', key: 'Nêu', part: 'Mở đoạn',
        short: 'Giới thiệu sự việc + nêu rõ thái độ tán thành',
        points: ['Nêu rõ sự việc, hiện tượng (thành lập CLB Đọc sách, phong trào thể thao…).', 'Khẳng định rõ em hoàn toàn tán thành / ủng hộ.'],
        frames: ['Em hoàn toàn tán thành với việc …… vì đây là một hoạt động vô cùng thiết thực và bổ ích.'],
      },
      {
        title: 'Lí do thứ nhất', key: 'Lí 1', part: 'Thân đoạn',
        short: 'Lợi ích quan trọng đầu tiên (dùng từ nối Thứ nhất / Trước hết)',
        points: ['Nêu lợi ích rõ ràng nhất cho học sinh hoặc cộng đồng.', 'Dùng từ nối mở ý: Trước hết, Thứ nhất…'],
        frames: ['Trước hết, hoạt động này giúp chúng em …… .'],
      },
      {
        title: 'Lí do thứ hai', key: 'Lí 2', part: 'Thân đoạn',
        short: 'Lợi ích tiếp theo (dùng từ nối Thứ hai / Bên cạnh đó)',
        points: ['Nêu thêm một lợi ích khác để tăng sức thuyết phục.', 'Dùng từ nối: Thứ hai, Bên cạnh đó, Không chỉ vậy…'],
        frames: ['Bên cạnh đó, việc …… còn tạo cơ hội để …… .'],
      },
      {
        title: 'Dẫn chứng cụ thể', key: 'Dẫn', part: 'Thân đoạn',
        short: 'Đưa ví dụ thực tế chứng minh lợi ích',
        points: ['Nêu ví dụ cụ thể từ lớp học, trường học hoặc bản thân em.', 'Cho thấy kết quả tốt đẹp khi thực hiện.'],
        frames: ['Thực tế ở lớp em cho thấy, từ khi …… , nhiều bạn đã …… .'],
      },
      {
        title: 'Khẳng định và kêu gọi', key: 'Kết', part: 'Kết đoạn',
        short: 'Khẳng định lại sự ủng hộ + lời kêu gọi cùng tham gia',
        points: ['Khẳng định lại lợi ích và thái độ tán thành.', 'Kêu gọi các bạn tích cực hưởng ứng.'],
        frames: ['Vì những lợi ích tuyệt vời ấy, em rất ủng hộ …… và mong tất cả các bạn sẽ cùng nhiệt tình tham gia.'],
      },
    ],
  },
  'phan-doi': {
    id: 'phan-doi',
    name: 'HK2: Nêu ý kiến phản đối một sự việc, hiện tượng',
    chant: 'Nêu – Hại 1 – Hại 2 – Dẫn – Đề',
    parts: [
      {
        title: 'Nêu ý kiến phản đối', key: 'Nêu', part: 'Mở đoạn',
        short: 'Giới thiệu hiện tượng chưa tốt + nêu rõ thái độ phản đối',
        points: ['Nêu rõ sự việc, hiện tượng tiêu cực (xả rác bừa bãi, dùng điện thoại quá nhiều…).', 'Khẳng định rõ em không đồng tình / kiên quyết phản đối.'],
        frames: ['Hiện nay, tình trạng …… vẫn còn diễn ra ở nhiều nơi và em hoàn toàn phản đối hành vi này.'],
      },
      {
        title: 'Tác hại thứ nhất', key: 'Hại 1', part: 'Thân đoạn',
        short: 'Nêu tác hại trực tiếp đầu tiên (Trước hết / Thứ nhất)',
        points: ['Chỉ rõ tác hại đối với môi trường, sức khoẻ hoặc học tập.', 'Giải thích ngắn gọn vì sao điều đó không tốt.'],
        frames: ['Trước hết, việc …… gây ra hậu quả nghiêm trọng là …… .'],
      },
      {
        title: 'Tác hại thứ hai', key: 'Hại 2', part: 'Thân đoạn',
        short: 'Nêu tác hại tiếp theo (Không chỉ vậy / Bên cạnh đó)',
        points: ['Mở rộng thêm tác hại đối với mọi người xung quanh hoặc thói quen xấu lâu dài.'],
        frames: ['Không chỉ vậy, …… còn làm ảnh hưởng xấu đến …… .'],
      },
      {
        title: 'Dẫn chứng thực tế', key: 'Dẫn', part: 'Thân đoạn',
        short: 'Nêu ví dụ cụ thể em từng chứng kiến',
        points: ['Đưa ra hình ảnh, sự việc cụ thể ở sân trường, công viên hay quanh em để thuyết phục người đọc.'],
        frames: ['Chẳng hạn, ở …… , nhiều người …… khiến khung cảnh trở nên …… .'],
      },
      {
        title: 'Đề xuất và khẳng định', key: 'Đề', part: 'Kết đoạn',
        short: 'Đề xuất cách khắc phục + lời kêu gọi hành động đúng',
        points: ['Đề xuất việc nên làm thay thế.', 'Kêu gọi mọi người cùng chấm dứt thói quen xấu.'],
        frames: ['Mỗi chúng ta cần …… để chấm dứt tình trạng này và xây dựng cuộc sống văn minh, tốt đẹp hơn.'],
      },
    ],
  },
};

export interface Sample {
  id: string;
  title: string;
  outline: OutlineId;
  source: string;
  /** Các câu của bài mẫu theo thứ tự, `f` = ý trong dàn ý (0–4) */
  sentences: { t: string; f: number }[];
  /** Cụm từ then chốt để điền khuyết: [chỉ số câu, cụm từ, cách viết khác được chấp nhận] */
  cloze: [number, string, string[]?][];
  /** Bài mẫu còn thiếu ý gì so với dàn ý – nhắc bé tự thêm khi viết bài của mình */
  missing: string[];
  /** Bậc 4 – bài thực hành: viết về truyện khác theo mẫu câu (`sample`: mỗi dòng một ý, thứ tự 1–5) */
  frameTask?: { story: string; sample: string };
  /** Câu bé từng viết chưa hay → câu đã sửa: sinh câu hỏi "Cách viết nào hay hơn?" ở bậc Nhận diện */
  fixes?: { before: string; after: string; why: string }[];
  /** Mã bài đọc gốc (PASSAGES) – hiện trên thẻ bài mẫu và trong từng câu luyện để bé đọc lại khi quên */
  passage?: string;
  /** Bài của bé – hiện lên đầu mục Viết văn để ôn trước */
  priority?: boolean;
  /**
   * Bài bé đã làm (chép nguyên văn) kèm chữa lỗi như cô giáo: đoạn `[[chữ sai|chữ sửa|lời chữa]]`
   * (chữ sửa để trống = bỏ đi; chữ sai để trống = thêm vào; lời chữa để trống = không đánh số).
   */
  original?: { date: string; text: string; praise: string[]; improve: string[] };
  /**
   * Bậc 6 – Thực hành (có khi tài liệu cho sẵn truyện gốc): đọc truyện (mã bài đọc trong PASSAGES) →
   * lập dàn ý (mỗi ý 1 câu chọn nội dung) → viết đoạn văn → so với bài mẫu.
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
    passage: 'bo-suu-tap-doc-dao',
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
        '“Vết sẹo” là câu chuyện em đọc lâu rồi mà vẫn nhớ mãi, vì nó rất cảm động.\nCâu chuyện kể về một cậu bé ngượng ngùng vì vết sẹo lớn trên má mẹ. Khi nghe mẹ kể với cô giáo, cậu mới biết mẹ bị bỏng vì liều mình cứu cậu khỏi đám cháy. Cuối cùng, cậu ôm chầm lấy mẹ, nước mắt lưng tròng.\nEm thích nhất nhân vật người mẹ vì mẹ dũng cảm và thương con vô cùng. Đặc biệt, chi tiết mẹ ghé thân che cho con khiến em thật xúc động.\nEm vô cùng cảm phục người mẹ. Câu chuyện giúp em hiểu rằng không nên đánh giá ai qua vẻ bề ngoài.\n“Vết sẹo” thật sự là một câu chuyện ý nghĩa, để lại trong em ấn tượng khó quên. Em sẽ luôn yêu thương và biết ơn mẹ.',
    },
  },
  {
    id: 'hct',
    title: 'Sự tích hoa cúc trắng',
    outline: 'cam-xuc',
    source: SRC,
    passage: 'hoa-cuc-trang',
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
        '“Hãy giữ vững ước mơ” là câu chuyện em rất thích, vì nó cho em thêm niềm tin vào ước mơ.\nCâu chuyện kể về một cậu bé nhà nghèo đã dũng cảm cứu con trai nhà quý tộc. Khi được hỏi về ước mơ, cậu ước được đi học để trở thành bác sĩ. Cuối cùng, nhờ nhà quý tộc giúp đỡ, cậu trở thành bác sĩ A-lếch-xan-đơ Fle-minh tìm ra thuốc pe-ni-xi-lin.\nEm thích nhất nhân vật cậu bé vì cậu dũng cảm và có ước mơ đẹp. Đặc biệt, chi tiết cậu bé nhà nghèo trở thành ân nhân của cả nhân loại khiến em thật bất ngờ.\nEm vô cùng cảm phục cậu bé. Câu chuyện giúp em hiểu rằng dù khó khăn, ta vẫn phải giữ vững ước mơ.\n“Hãy giữ vững ước mơ” thật sự là một câu chuyện ý nghĩa. Em sẽ chăm chỉ học tập để thực hiện ước mơ của mình.',
    },
  },
  {
    id: 'vs',
    title: 'Vết sẹo',
    outline: 'cam-xuc',
    source: SRC,
    passage: 'vet-seo',
    sentences: [
      { t: '“Vết sẹo” trong tập sách “Những hạt giống tâm hồn” là câu chuyện em đọc lâu rồi mà vẫn nhớ mãi, vì nó vô cùng cảm động.', f: 0 },
      { t: 'Câu chuyện kể về một cậu bé luôn ngượng ngùng vì vết sẹo lớn trên má mẹ.', f: 1 },
      { t: 'Khi nhà trường mời phụ huynh đi họp, cậu không muốn cô giáo và các bạn gặp mẹ mình.', f: 1 },
      { t: 'Sau buổi họp, cậu tình cờ nghe mẹ kể với cô giáo về nguồn gốc vết sẹo.', f: 1 },
      { t: 'Hồi cậu còn đỏ hỏn, căn phòng bị hỏa hoạn, mẹ đã liều mình lao vào đám cháy và ghé thân che cho con khi thanh xà rơi xuống.', f: 1 },
      { t: 'Nghe xong, cậu bé ùa tới ôm chầm lấy mẹ, nước mắt lưng tròng.', f: 1 },
      { t: 'Em thích nhất nhân vật người mẹ vì mẹ vừa dũng cảm, vừa thương con vô bờ bến.', f: 2 },
      { t: 'Đặc biệt, chi tiết mẹ ghé thân che cho con rồi bất tỉnh khiến em thật xúc động.', f: 2 },
      { t: 'Mẹ còn nói rằng mẹ không bao giờ hối hận về vết sẹo ấy.', f: 2 },
      { t: 'Em vô cùng cảm phục đức hi sinh thầm lặng của người mẹ.', f: 3 },
      { t: 'Câu chuyện giúp em hiểu rằng không nên đánh giá ai qua vẻ bề ngoài, vì đằng sau mỗi vết sẹo có thể là cả một tình yêu thương lớn lao.', f: 3 },
      { t: '“Vết sẹo” thật sự là một câu chuyện ý nghĩa, để lại trong em ấn tượng khó quên.', f: 4 },
      { t: 'Em sẽ luôn yêu thương, biết ơn mẹ và không bao giờ ngại ngùng vì vẻ bề ngoài của người thân.', f: 4 },
    ],
    cloze: [
      [0, 'nhớ mãi'],
      [4, 'liều mình'],
      [5, 'nước mắt lưng tròng'],
      [6, 'thương con vô bờ bến'],
      [7, 'thật xúc động'],
      [9, 'đức hi sinh thầm lặng'],
      [10, 'vẻ bề ngoài'],
      [11, 'ấn tượng khó quên'],
    ],
    missing: [],
  },
  {
    id: 'gvum',
    title: 'Hãy giữ vững ước mơ',
    outline: 'cam-xuc',
    source: SRC,
    passage: 'giu-vung-uoc-mo',
    sentences: [
      { t: '“Hãy giữ vững ước mơ” trong tập sách “Quà tặng cuộc sống” là câu chuyện em rất thích, vì nó cho em thêm niềm tin vào ước mơ của mình.', f: 0 },
      { t: 'Câu chuyện kể về một cậu bé con nhà nông dân nghèo ở nước Anh đã dũng cảm cứu con trai của một nhà quý tộc khi bạn ấy ngã xuống vực nước sâu.', f: 1 },
      { t: 'Để cảm ơn, nhà quý tộc ân cần hỏi về ước mơ của cậu.', f: 1 },
      { t: 'Lúc đầu, cậu chỉ nghĩ sẽ tiếp tục nghề làm ruộng của cha, vì nhà nghèo thì chẳng dám ước mơ.', f: 1 },
      { t: 'Mãi sau, cậu mới nói ra ước mơ được đi học để trở thành bác sĩ.', f: 1 },
      { t: 'Nhà quý tộc khuyên cậu hãy giữ vững ước mơ và nhận chi trả mọi chi phí học tập.', f: 1 },
      { t: 'Sau này, cậu bé trở thành bác sĩ A-lếch-xan-đơ Fle-minh lừng danh, người tìm ra thần dược pe-ni-xi-lin.', f: 1 },
      { t: 'Em thích nhất nhân vật cậu bé vì cậu vừa dũng cảm, vừa khiêm tốn.', f: 2 },
      { t: 'Đặc biệt, chi tiết cậu bé nhà nghèo trở thành ân nhân của cả nhân loại khiến em thật bất ngờ.', f: 2 },
      { t: 'Em vô cùng cảm phục cậu bé và cũng rất quý tấm lòng biết ơn của nhà quý tộc.', f: 3 },
      { t: 'Câu chuyện giúp em hiểu rằng dù hoàn cảnh khó khăn, ta vẫn phải giữ vững ước mơ, và lòng tốt sẽ được đền đáp xứng đáng.', f: 3 },
      { t: '“Hãy giữ vững ước mơ” thật sự là một câu chuyện ý nghĩa, để lại trong em ấn tượng khó quên.', f: 4 },
      { t: 'Em sẽ chăm chỉ học tập để thực hiện ước mơ của mình.', f: 4 },
    ],
    cloze: [
      [0, 'niềm tin'],
      [1, 'dũng cảm'],
      [5, 'giữ vững ước mơ'],
      [6, 'thần dược pe-ni-xi-lin', ['thần dược penixilin', 'thần dược pênixilin']],
      [7, 'khiêm tốn'],
      [8, 'ân nhân của cả nhân loại'],
      [10, 'lòng tốt sẽ được đền đáp'],
      [11, 'ấn tượng khó quên'],
    ],
    missing: [],
  },
  {
    id: 'tg',
    title: 'Thánh Gióng',
    outline: 'nhan-vat',
    source: SRC,
    passage: 'thanh-giong',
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
        'Nhân vật chính trong câu chuyện “Bông sen trong giếng ngọc” là Mạc Đĩnh Chi. Đây là nhân vật khiến em vô cùng ngưỡng mộ.\nĐó là một cậu bé có ngoại hình đen đủi, xấu xí và nhà rất nghèo.\nThông qua hành động đứng ngoài lớp nghe giảng, bắt đom đóm bỏ vào vỏ trứng để học bài, em thấy nhân vật là người có phẩm chất ham học, vượt khó. Hơn thế nữa, cậu còn có ý chí không nản lòng, thể hiện qua việc làm bài phú “Bông sen trong giếng ngọc” dâng vua khi bị chê xấu xí.\nNhân vật Mạc Đĩnh Chi đại diện cho những người tài giỏi, có ý chí vươn lên.\nEm thực sự khâm phục Mạc Đĩnh Chi. Em sẽ noi gương ông để chăm chỉ học tập, hoàn thiện bản thân mình mỗi ngày.',
    },
  },
  {
    id: 'bsgn',
    title: 'Bông sen trong giếng ngọc',
    outline: 'nhan-vat',
    source: SRC,
    passage: 'bong-sen-gieng-ngoc',
    sentences: [
      { t: 'Nhân vật chính trong câu chuyện “Bông sen trong giếng ngọc” của tác giả Thái Vũ là Mạc Đĩnh Chi.', f: 0 },
      { t: 'Đây là nhân vật khiến em vô cùng ngưỡng mộ và tự hào.', f: 0 },
      { t: 'Mạc Đĩnh Chi có vẻ ngoài đen đủi, xấu xí, người bé loắt choắt.', f: 1 },
      { t: 'Nhà ông lại rất nghèo nên không thể đến lớp cùng bè bạn.', f: 1 },
      { t: 'Thông qua việc mới bốn tuổi đã nổi danh lanh lợi, thần đồng, em thấy Mạc Đĩnh Chi là người vô cùng thông minh.', f: 2 },
      { t: 'Hơn thế nữa, cậu bé còn rất ham học: đứng ngoài lớp nghe thầy giảng, đêm đến bắt đom đóm cho vào vỏ trứng để lấy ánh sáng học bài.', f: 2 },
      { t: 'Nhờ chăm chỉ, miệt mài, cậu sớm trở thành học trò giỏi nhất trường.', f: 2 },
      { t: 'Khi thi đỗ đầu mà vua chê ngoại hình, toan không cho đỗ, ông không hề nản chí.', f: 2 },
      { t: 'Ông làm bài phú “Bông sen trong giếng ngọc” để tỏ rõ chí hướng và tài năng, khiến vua quyết định lấy ông đỗ Trạng nguyên.', f: 2 },
      { t: 'Về sau, ông nhiều lần đi sứ, làm vua Nguyên nể trọng và được tặng danh hiệu “Lưỡng quốc Trạng nguyên”.', f: 2 },
      { t: 'Nhân vật Mạc Đĩnh Chi đại diện cho những người nghèo mà hiếu học, có ý chí vượt khó và tài năng thật sự.', f: 3 },
      { t: 'Ông giúp em hiểu rằng giá trị của con người nằm ở tài năng và phẩm chất, không phải ở vẻ bề ngoài.', f: 3 },
      { t: 'Em thực sự khâm phục Mạc Đĩnh Chi.', f: 4 },
      { t: 'Em sẽ noi gương ông, chăm chỉ học tập, không ngại khó khăn để hoàn thiện bản thân mình mỗi ngày.', f: 4 },
    ],
    cloze: [
      [1, 'ngưỡng mộ và tự hào'],
      [2, 'người bé loắt choắt'],
      [4, 'thần đồng'],
      [5, 'bắt đom đóm'],
      [6, 'học trò giỏi nhất trường'],
      [7, 'không hề nản chí'],
      [9, 'Lưỡng quốc Trạng nguyên', ['lưỡng quốc trạng nguyên']],
      [11, 'vẻ bề ngoài'],
      [13, 'noi gương'],
    ],
    missing: [],
  },
  {
    id: 'thnm',
    title: 'Tiếng hạt nảy mầm (bài của Ngân)',
    outline: 'bai-tho',
    source: 'Bài kiểm tra Viết của Ngân 03/12/2026 – đã sửa',
    passage: 'tieng-hat-nay-mam',
    priority: true,
    original: {
      date: '03/12/2026',
      text: 'Hình ảnh những đôi bàn tay nhỏ bé miệt mài học từng con chữ, những ánh mắt chăm chú hướng về cô giáo đã để lại trong em niềm xúc động khó tả. Đó chính là những hình ảnh đẹp trong bài thơ “Tiếng hạt nảy mầm” của tác giả Tô Hà. [[Bài thơ giúp em hiểu về sự kiên trì, chăm chỉ và niềm tin vào bản thân mình.||Câu bài học đặt quá sớm – chuyển xuống ý 4 (Cảm xúc và bài học).]] Bài thơ đã mở ra trước mắt em một lớp học đặc biệt, nơi những [[học sinh|bạn học sinh|]] khiếm thính đang ngày ngày chăm chỉ học tập và [[kiên trì nghe cô giáo giảng|chăm chú dõi theo từng cử chỉ của cô|Ý mâu thuẫn: các bạn khiếm thính không nghe được.]]. Dù không nghe được nhưng [[các em học sinh|các bạn|Cả bài gọi “các bạn” thì gọi thống nhất.]] luôn chăm chú khám phá và chạm tới những chân trời tri thức. [[|Em thích nhất hai câu thơ: “Sau ngón tay cô đấy / Là tiếng hạt nảy mầm”, vì đôi bàn tay cô giáo đã mang cả thế giới âm thanh đến với các bạn.|Thiếu câu thơ dẫn chứng – viết về bài thơ thì phải trích thơ.]] Hình ảnh các bạn nhỏ say sưa tập đọc từng con chữ khiến em vô cùng cảm động. Các bạn mặc dù không thể cất lên tiếng nói rõ ràng như bao người nhưng lại giao tiếp bằng ánh mắt, đôi bàn tay và cả trái tim của mình. Mỗi cử chỉ, ánh mắt tưởng như bình thường mà lại chứa đựng biết bao cố gắng và khát khao được hòa nhập với thế giới. [[Nhưng|Bên cạnh đó,|“Nhưng” dùng cho hai ý trái ngược; ở đây là thêm ý (cô đã chữa).]] em càng cảm phục hơn khi nghĩ đến cô giáo – người đã dành trọn tình yêu thương của mình và sự kiên nhẫn để dìu dắt, [[hướng dẫn|chỉ bảo|Lặp từ: câu sau lại có “hướng dẫn”.]] các học trò nhỏ. Cô nhẹ nhàng hướng dẫn từng động tác, ân cần dạy các bạn từng con chữ, cách đọc và luôn động viên để các bạn vượt qua [[Khó khăn|khó khăn|Không viết hoa chữ K giữa câu.]]. Có lẽ, mỗi bài học ở lớp học ấy đều được đánh đổi bằng rất nhiều mồ hôi, công sức và tình yêu thương [[của giáo|của cô giáo|Thiếu chữ “cô” (cô giáo đã chữa).]] dành cho các bạn nhỏ. [[Sau khi đọc bài thơ, em cảm nhận được|Đọc bài thơ, em như nghe thấy “tiếng hạt nảy mầm” – đó là|Nhắc lại tên bài thơ cho thấy em hiểu ý nghĩa nhan đề.]] những hạt mầm tri thức đang âm thầm nảy nở trong tâm hồn của các bạn học sinh. Những hạt mầm ấy dù bé nhỏ nhưng chứa đựng [[bao nhiêu|biết bao|“Biết bao” hợp với văn bộc lộ cảm xúc hơn.]] niềm tin, niềm hi vọng về một tương lai tươi sáng dành cho [[các bạn nhỏ|các bạn|“Các bạn nhỏ” lặp lại quá nhiều lần.]]. Em thấy rất thương các bạn nhỏ vì những thiệt thòi mà các bạn ấy phải trải qua, nhưng em lại vô cùng khâm phục nghị lực vươn lên của các bạn. [[|Bài thơ giúp em hiểu rằng sự kiên trì, chăm chỉ và niềm tin vào bản thân sẽ giúp ta vượt qua mọi khó khăn.|Câu bài học đặt ở đây (ý 4) mới đúng dàn ý.]] “Tiếng hạt nảy mầm” thực sự là một bài thơ giàu ý nghĩa, gieo vào em một cảm xúc [[đẹp để sẽ|đẹp sẽ|Thừa chữ “để”.]] còn đọng lại trong trái tim em mãi mãi. [[|Em tự nhủ sẽ chăm chỉ học tập hơn để không phụ công thầy cô.|Kết đoạn thiếu liên hệ bản thân.]]',
      praise: [
        'Mở đoạn sáng tạo: bắt đầu bằng một hình ảnh đẹp rồi mới giới thiệu tên bài thơ, tác giả.',
        'Từ ngữ giàu cảm xúc: khát khao hòa nhập, chân trời tri thức, hạt mầm tri thức.',
        'Có cảm xúc với cả các bạn học sinh lẫn cô giáo; câu kết đoạn hay.',
      ],
      improve: [
        'Bắt buộc có 1–2 câu thơ dẫn chứng ở ý 3.',
        'Không viết ý mâu thuẫn với bài thơ (bạn khiếm thính “nghe cô giảng”).',
        'Câu bài học đặt ở ý 4; kết đoạn thêm liên hệ bản thân.',
        'Tránh lặp từ (hướng dẫn, các bạn nhỏ). Bài dài khoảng 400 chữ, khoảng 15 chỗ gạch xóa → viết gọn còn khoảng 280 chữ để trình bày sạch đẹp.',
      ],
    },
    sentences: [
      { t: 'Hình ảnh những đôi bàn tay nhỏ bé miệt mài học từng con chữ, những ánh mắt chăm chú hướng về cô giáo trong bài thơ “Tiếng hạt nảy mầm” của tác giả Tô Hà đã để lại trong em niềm xúc động khó tả.', f: 0 },
      { t: 'Bài thơ mở ra trước mắt em một lớp học đặc biệt, nơi những bạn học sinh khiếm thính ngày ngày chăm chỉ học tập và chăm chú dõi theo từng cử chỉ của cô giáo.', f: 1 },
      { t: 'Dù không nghe được, các bạn vẫn kiên trì khám phá và chạm tới những chân trời tri thức.', f: 1 },
      { t: 'Em thích nhất hai câu thơ: “Sau ngón tay cô đấy / Là tiếng hạt nảy mầm”, vì đôi bàn tay cô giáo đã mang cả thế giới âm thanh đến với các bạn.', f: 2 },
      { t: 'Hình ảnh các bạn say sưa tập đọc từng con chữ khiến em vô cùng cảm động.', f: 2 },
      { t: 'Tuy không thể cất lên tiếng nói rõ ràng như bao người, các bạn vẫn giao tiếp bằng ánh mắt, đôi bàn tay và cả trái tim của mình.', f: 2 },
      { t: 'Mỗi cử chỉ tưởng như bình thường lại chứa đựng biết bao cố gắng và khát khao được hòa nhập với thế giới.', f: 2 },
      { t: 'Bên cạnh đó, em càng cảm phục cô giáo – người đã dành trọn tình yêu thương và sự kiên nhẫn để dìu dắt những học trò nhỏ.', f: 2 },
      { t: 'Cô nhẹ nhàng chỉ bảo từng động tác, ân cần dạy từng con chữ, cách đọc và luôn động viên các bạn vượt qua khó khăn.', f: 2 },
      { t: 'Có lẽ, mỗi bài học ở lớp học ấy đều được đánh đổi bằng rất nhiều mồ hôi, công sức và tình thương của cô.', f: 2 },
      { t: 'Đọc bài thơ, em như nghe thấy “tiếng hạt nảy mầm” – đó là những hạt mầm tri thức đang âm thầm nảy nở trong tâm hồn các bạn.', f: 3 },
      { t: 'Em thương các bạn vì những thiệt thòi phải trải qua, nhưng lại vô cùng khâm phục nghị lực vươn lên của các bạn.', f: 3 },
      { t: 'Bài thơ giúp em hiểu rằng sự kiên trì, chăm chỉ và niềm tin vào bản thân sẽ giúp ta vượt qua mọi khó khăn.', f: 3 },
      { t: '“Tiếng hạt nảy mầm” thực sự là một bài thơ giàu ý nghĩa, gieo vào em một cảm xúc đẹp sẽ còn đọng lại trong trái tim em mãi mãi.', f: 4 },
      { t: 'Em tự nhủ sẽ chăm chỉ học tập hơn để không phụ công thầy cô.', f: 4 },
    ],
    cloze: [
      [0, 'niềm xúc động khó tả'],
      [2, 'chân trời tri thức'],
      [3, 'thế giới âm thanh'],
      [6, 'khát khao được hòa nhập', ['khát khao được hoà nhập', 'khát khao hòa nhập', 'khát khao hoà nhập']],
      [7, 'dìu dắt'],
      [9, 'mồ hôi, công sức', ['mồ hôi công sức']],
      [10, 'hạt mầm tri thức'],
      [11, 'nghị lực vươn lên'],
      [13, 'giàu ý nghĩa'],
    ],
    missing: [],
    fixes: [
      {
        before: 'Những học sinh khiếm thính đang ngày ngày chăm chỉ học tập và kiên trì nghe cô giáo giảng.',
        after: 'Những bạn học sinh khiếm thính ngày ngày chăm chỉ học tập và chăm chú dõi theo từng cử chỉ của cô giáo.',
        why: 'Các bạn khiếm thính không nghe được, nên viết “nghe cô giáo giảng” là mâu thuẫn.',
      },
      {
        before: 'Nhưng em càng cảm phục hơn khi nghĩ đến cô giáo.',
        after: 'Bên cạnh đó, em càng cảm phục cô giáo.',
        why: '“Nhưng” dùng khi hai ý trái ngược nhau. Ở đây là nói thêm một ý mới → dùng “Bên cạnh đó” (cô giáo đã chữa).',
      },
      {
        before: 'Cô dành trọn tình yêu thương để dìu dắt, hướng dẫn các học trò nhỏ. Cô nhẹ nhàng hướng dẫn từng động tác.',
        after: 'Cô dành trọn tình yêu thương để dìu dắt những học trò nhỏ. Cô nhẹ nhàng chỉ bảo từng động tác.',
        why: 'Hai câu liền nhau đều có “hướng dẫn” → lặp từ. Thay bằng từ cùng nghĩa: chỉ bảo.',
      },
      {
        before: 'Bài thơ giúp em hiểu về sự kiên trì. Bài thơ đã mở ra trước mắt em một lớp học đặc biệt.',
        after: 'Bài thơ mở ra trước mắt em một lớp học đặc biệt. (Câu bài học để ở ý 4, gần cuối bài.)',
        why: 'Hai câu liền nhau cùng bắt đầu bằng “Bài thơ”, và bài học phải đặt ở ý 4 – sau khi đã nói về hình ảnh em thích.',
      },
      {
        before: 'Dù không nghe được nhưng các em học sinh luôn chăm chú khám phá.',
        after: 'Dù không nghe được, các bạn vẫn kiên trì khám phá.',
        why: 'Cả bài em gọi là “các bạn” thì gọi thống nhất, không lúc “các bạn” lúc “các em học sinh”.',
      },
      {
        before: 'Sau khi đọc bài thơ, em cảm nhận được những hạt mầm tri thức đang âm thầm nảy nở.',
        after: 'Đọc bài thơ, em như nghe thấy “tiếng hạt nảy mầm” – đó là những hạt mầm tri thức đang âm thầm nảy nở.',
        why: 'Nhắc lại đúng tên bài thơ cho thấy em hiểu ý nghĩa nhan đề – được điểm cao hơn.',
      },
      {
        before: 'Chỉ kể lại các hình ảnh trong bài thơ.',
        after: 'Chép 1–2 câu thơ em thích nhất rồi nói vì sao em thích.',
        why: 'Viết về bài thơ thì phải có câu thơ làm dẫn chứng – đây là chỗ bài của em còn thiếu.',
      },
      {
        before: 'Kết đoạn chỉ khen bài thơ hay.',
        after: 'Kết đoạn khen bài thơ + liên hệ bản thân: “Em tự nhủ sẽ chăm chỉ học tập hơn…”',
        why: 'Kết đoạn cần cả khẳng định giá trị bài thơ và điều em sẽ làm.',
      },
    ],
  },
  {
    id: 'hctn',
    title: 'Sự tích hoa cúc trắng (bài của Ngân)',
    outline: 'cam-xuc',
    source: 'Bài kiểm tra Viết của Ngân 26/11/2026 – đã sửa',
    passage: 'hoa-cuc-trang-vn',
    priority: true,
    original: {
      date: '26/11/2026',
      text: 'Trong kho tàng truyện cổ tích Việt Nam, em đã được đọc rất nhiều câu chuyện hay và ý nghĩa, nhưng câu chuyện để lại trong em [[nhiều ấn tượng sâu sắc nhất|ấn tượng sâu sắc nhất|“Nhiều” và “nhất” không dùng cùng nhau.]] là “[[Hoa cúc trắng|Sự tích hoa cúc trắng|Viết đúng, đủ tên truyện.]]”. Câu chuyện kể về hai mẹ con nhà nghèo sống trong một túp lều. Một hôm, mẹ cô bé lâm bệnh nặng [[và ốm||“Bệnh nặng” đã là ốm → thừa, lặp ý.]], khó mà chữa [[được|khỏi|Dùng “chữa khỏi” mới đúng nghĩa.]]. [[Cô bé Khóc rất lâu, bỗng nhiên có một ông già tới và hỏi.|Thương mẹ, cô bé lên đường tìm thầy thuốc và gặp một cụ già râu tóc bạc phơ.|Theo bài đọc, cô bé đi tìm thầy thuốc mới gặp cụ già. Câu “tới và hỏi” bị cụt – hỏi gì? Viết hoa sai chữ “Khóc”. Gọi “cụ già” lễ phép hơn “ông già”.]] [[Biết chuyện, ông bảo cô gái đi tìm hoa cúc. Nhưng sau khi tìm thấy, ông nói: “Bông hoa có bao nhiêu cánh thì mẹ cháu sống được bấy nhiêu ngày”.|Cụ bảo cô vào rừng tìm bông hoa trắng ở gốc cây đa cổ thụ và dặn: bông hoa có bao nhiêu cánh thì mẹ cô sống thêm được bấy nhiêu ngày.|Cụ già dặn TRƯỚC khi cô bé đi tìm hoa, nên không dùng “Nhưng sau khi tìm thấy”. Lúc gọi “cô bé”, lúc gọi “cô gái” → gọi thống nhất. Lúc đó hoa chưa có tên “hoa cúc”.]] [[Sau đó, cô nhìn|Vượt qua bao khó khăn, cô bé tìm được|Thêm ý cô bé vượt khó vào rừng – chi tiết làm nổi bật lòng hiếu thảo.]] bông hoa nhưng nó chỉ có [[5|năm|Trong bài văn, viết số bằng chữ.]] cánh. [[Mặc dù vậy, cô đã xé nó ra thành từng cánh và trở lên nhiều cánh tới mức không đếm được.|Muốn mẹ sống thật lâu, cô liền xé nhỏ mỗi cánh hoa thành vô số sợi nhỏ, nhiều đến mức không đếm được.|Sai chính tả “trở lên” → “trở nên”. “Mặc dù vậy” không hợp nghĩa. Hoa vốn đã có từng cánh – cô bé xé mỗi cánh thành sợi nhỏ.]] Nhờ vậy, [[mẹ cô khoẻ mạnh và sống với nhau|người mẹ khỏi bệnh và hai mẹ con sống bên nhau|Thiếu chủ ngữ: “sống với nhau” phải có “hai mẹ con”.]] thật hạnh phúc. [[Câu chuyện chứa đựng bài học có ý nghĩa về lòng hiếu thảo, sự thông minh để làm cho mẹ khoẻ mạnh và sống với mình lâu và thật hạnh phúc.||Câu dài, lủng củng, lặp “khoẻ mạnh”, “hạnh phúc” → bỏ; bài học viết gọn ở phía sau.]] Em rất yêu mến cô bé trong câu chuyện bởi vì [[cô rất thông minh và hiếu thảo để cứu mẹ mình|cô vừa hiếu thảo, vừa thông minh|“Thông minh và hiếu thảo để cứu mẹ” chưa rõ nghĩa.]]. [[|Đặc biệt, chi tiết cô bé xé nhỏ từng cánh hoa để mẹ được sống lâu hơn khiến em thật bất ngờ và xúc động.|Thiếu ý 3: phải nêu chi tiết em thích nhất.]] [[Đồng thời, em nhận ra rằng chỉ cần có ý chí, nghị lực và lòng tốt, con người sẽ có thể vượt qua những thử thách trong cuộc sống.|Câu chuyện giúp em hiểu rằng lòng hiếu thảo là tình cảm vô cùng đáng quý.|Bài học chưa đúng trọng tâm: truyện ca ngợi lòng hiếu thảo, không nói về ý chí, nghị lực.]] “[[Hoa cúc trắng|Sự tích hoa cúc trắng|]]” sẽ mãi là câu chuyện cổ tích mà em yêu thích, bởi câu chuyện đã gieo vào lòng em niềm tin rằng [[chỉ cần ý chí, sự thông minh và lòng hiếu thảo sẽ mang lại sự vui vẻ và những người tốt bụng xứng đáng được hưởng hạnh phúc|những người con hiếu thảo sẽ luôn được hưởng hạnh phúc|Câu quá dài, ý rối, lặp “ý chí”, “thông minh”.]]. [[Em rất yêu thích câu chuyện này, em|Em|Lặp ý “yêu thích” với câu trước.]] sẽ học [[hỏi sự hiếu thảo của cô bé và sẽ giữ gìn cuốn truyện thật sạch sẽ|tập lòng hiếu thảo của cô bé, luôn yêu thương và chăm sóc mẹ mỗi ngày|Liên hệ bản thân phải gắn với bài học hiếu thảo; “giữ gìn cuốn truyện” bị lạc ý.]].',
      praise: [
        'Câu mở đoạn hay, có ấn tượng chung (“ấn tượng sâu sắc nhất”).',
        'Kể tóm tắt có đủ mở đầu – diễn biến – kết thúc, nhớ đúng lời dặn “bao nhiêu cánh – bấy nhiêu ngày”.',
        'Có nêu tình cảm với nhân vật và có liên hệ bản thân.',
      ],
      improve: [
        'Kể đúng thứ tự bài đọc: cô bé đi tìm thầy thuốc → gặp cụ già → cụ dặn tìm hoa ở gốc đa → cô vượt khó tìm hoa → xé cánh hoa thành sợi nhỏ.',
        'Ý 3 phải nêu chi tiết em thích nhất (xé nhỏ cánh hoa).',
        'Bài học đúng trọng tâm: lòng hiếu thảo.',
        'Chính tả: “trở lên” → “trở nên”; không viết hoa chữ K giữa câu (Khó, Khóc, Khoẻ, Không).',
        'Câu ngắn gọn, tránh lặp “hạnh phúc”, “thông minh”, “yêu thích”.',
      ],
    },
    sentences: [
      { t: 'Trong kho tàng truyện cổ tích Việt Nam, em đã được đọc rất nhiều câu chuyện hay, nhưng câu chuyện để lại trong em ấn tượng sâu sắc nhất là “Sự tích hoa cúc trắng”.', f: 0 },
      { t: 'Câu chuyện kể về hai mẹ con nhà nghèo sống trong một túp lều nhỏ.', f: 1 },
      { t: 'Một hôm, người mẹ lâm bệnh nặng, khó mà chữa khỏi.', f: 1 },
      { t: 'Thương mẹ, cô bé lên đường tìm thầy thuốc và gặp một cụ già râu tóc bạc phơ.', f: 1 },
      { t: 'Cụ bảo cô vào rừng tìm bông hoa trắng ở gốc cây đa cổ thụ và dặn: bông hoa có bao nhiêu cánh thì mẹ cô sống thêm được bấy nhiêu ngày.', f: 1 },
      { t: 'Vượt qua bao khó khăn, cô bé tìm được bông hoa nhưng hoa chỉ có vài cánh.', f: 1 },
      { t: 'Muốn mẹ sống thật lâu, cô liền xé nhỏ mỗi cánh hoa thành vô số sợi nhỏ, nhiều đến mức không đếm được.', f: 1 },
      { t: 'Nhờ vậy, người mẹ khỏi bệnh và hai mẹ con sống bên nhau thật hạnh phúc.', f: 1 },
      { t: 'Em rất yêu mến cô bé trong câu chuyện vì cô vừa hiếu thảo, vừa thông minh.', f: 2 },
      { t: 'Đặc biệt, chi tiết cô bé xé nhỏ từng cánh hoa để mẹ được sống lâu hơn khiến em thật bất ngờ và xúc động.', f: 2 },
      { t: 'Em vô cùng cảm phục tấm lòng yêu thương mẹ sâu sắc của cô bé.', f: 3 },
      { t: 'Câu chuyện giúp em hiểu rằng lòng hiếu thảo là tình cảm vô cùng đáng quý.', f: 3 },
      { t: 'Em cũng tin rằng những người con hiếu thảo sẽ luôn xứng đáng được hưởng hạnh phúc.', f: 3 },
      { t: '“Sự tích hoa cúc trắng” thật sự là một câu chuyện cổ tích giàu ý nghĩa, sẽ còn ở mãi trong trái tim em.', f: 4 },
      { t: 'Em sẽ học tập lòng hiếu thảo của cô bé, luôn yêu thương và chăm sóc mẹ mỗi ngày.', f: 4 },
    ],
    cloze: [
      [0, 'ấn tượng sâu sắc nhất'],
      [2, 'lâm bệnh nặng'],
      [3, 'râu tóc bạc phơ'],
      [4, 'gốc cây đa cổ thụ'],
      [6, 'vô số sợi nhỏ'],
      [9, 'thật bất ngờ và xúc động'],
      [11, 'vô cùng đáng quý'],
      [12, 'xứng đáng được hưởng hạnh phúc'],
      [13, 'giàu ý nghĩa'],
    ],
    missing: [],
    fixes: [
      {
        before: 'Một hôm, mẹ cô bé lâm bệnh nặng và ốm, khó mà chữa được.',
        after: 'Một hôm, người mẹ lâm bệnh nặng, khó mà chữa khỏi.',
        why: '“Lâm bệnh nặng” đã có nghĩa là ốm → viết thêm “và ốm” là thừa, lặp ý.',
      },
      {
        before: 'Mặc dù vậy, cô đã xé nó ra thành từng cánh và trở lên nhiều cánh tới mức không đếm được.',
        after: 'Muốn mẹ sống thật lâu, cô liền xé nhỏ mỗi cánh hoa thành vô số sợi nhỏ, nhiều đến mức không đếm được.',
        why: 'Sai chính tả: “trở lên” → “trở nên”. Bông hoa vốn đã có từng cánh, nên cô bé xé mỗi cánh thành sợi nhỏ.',
      },
      {
        before: 'Nhờ vậy, mẹ cô khoẻ mạnh và sống với nhau thật hạnh phúc.',
        after: 'Nhờ vậy, người mẹ khỏi bệnh và hai mẹ con sống bên nhau thật hạnh phúc.',
        why: '“Sống với nhau” phải có hai người → thêm “hai mẹ con” cho câu rõ nghĩa.',
      },
      {
        before: 'Cô bé khóc rất lâu, bỗng nhiên có một ông già tới và hỏi.',
        after: 'Thương mẹ, cô bé lên đường tìm thầy thuốc và gặp một cụ già râu tóc bạc phơ.',
        why: 'Kể đúng bài đọc: cô bé đi tìm thầy thuốc mới gặp cụ già. Câu “tới và hỏi” còn cụt – hỏi gì? Gọi “cụ già” lễ phép hơn “ông già”.',
      },
      {
        before: 'Nhưng sau khi tìm thấy, ông nói: “Bông hoa có bao nhiêu cánh thì mẹ cháu sống được bấy nhiêu ngày”.',
        after: 'Cụ bảo cô vào rừng tìm bông hoa trắng ở gốc cây đa cổ thụ và dặn: bông hoa có bao nhiêu cánh thì mẹ cô sống thêm được bấy nhiêu ngày.',
        why: 'Theo bài đọc, cụ già dặn TRƯỚC khi cô bé đi tìm hoa, nên không dùng “Nhưng sau khi tìm thấy”.',
      },
      {
        before: 'Em rất yêu mến cô bé trong câu chuyện bởi vì cô rất thông minh và hiếu thảo để cứu mẹ mình.',
        after: 'Đặc biệt, chi tiết cô bé xé nhỏ từng cánh hoa để mẹ được sống lâu hơn khiến em thật bất ngờ và xúc động.',
        why: 'Ý 3 “Điều em thích” phải nêu một chi tiết cụ thể em thích nhất, không chỉ khen chung chung.',
      },
      {
        before: 'Em nhận ra rằng chỉ cần có ý chí, nghị lực và lòng tốt, con người sẽ vượt qua những thử thách trong cuộc sống.',
        after: 'Câu chuyện giúp em hiểu rằng lòng hiếu thảo là tình cảm vô cùng đáng quý.',
        why: 'Bài học phải đúng với câu chuyện: truyện ca ngợi lòng hiếu thảo, không nói về ý chí, nghị lực.',
      },
      {
        before: 'Em sẽ học hỏi sự hiếu thảo của cô bé và sẽ giữ gìn cuốn truyện thật sạch sẽ.',
        after: 'Em sẽ học tập lòng hiếu thảo của cô bé, luôn yêu thương và chăm sóc mẹ mỗi ngày.',
        why: 'Liên hệ bản thân phải gắn với bài học (hiếu thảo với mẹ). “Giữ gìn cuốn truyện” bị lạc ý.',
      },
      {
        before: 'Trong kho tàng truyện cổ tích Việt Nam, … câu chuyện để lại trong em nhiều ấn tượng sâu sắc nhất là “Hoa cúc trắng”.',
        after: 'Trong kho tàng truyện cổ tích Việt Nam, … câu chuyện để lại trong em ấn tượng sâu sắc nhất là “Sự tích hoa cúc trắng”.',
        why: 'Viết đúng, đủ tên truyện “Sự tích hoa cúc trắng”. “Nhiều” và “nhất” không dùng cùng nhau.',
      },
    ],
  },
  {
    id: 'mn',
    title: 'Mầm non (bài của Ngân)',
    outline: 'bai-tho',
    source: 'Bài kiểm tra Viết của Ngân 11/12/2026 – đã sửa',
    passage: 'mam-non',
    priority: true,
    original: {
      date: '11/12/2026',
      text: 'Mỗi khi mùa xuân về, đất trời như bừng tỉnh sau những ngày đông lạnh giá, em lại nhớ đến bài thơ “Mầm non” của nhà thơ Võ Quảng. Bài thơ đã vẽ nên trước mắt em một bức tranh thiên nhiên [[mùa xuân|lúc đông tàn, xuân đến|Bài thơ tả cảnh cuối đông (mưa phùn, lá rụng, rừng thưa) rồi mới đến mùa xuân.]] thật tươi đẹp và tràn đầy sức sống. [[Những trồi non xanh biếc như đang say ngủ, khẽ nép mình|Dưới vỏ một cành bàng, mầm non nho nhỏ còn nằm nép lặng im,|Chính tả: “chồi”, không phải “trồi”. Lúc này mầm còn nằm trong vỏ, chưa “xanh biếc” – đến khổ cuối mới “khoác áo màu xanh biếc”. Dùng hình ảnh trong thơ.]] chờ đợi ngày được đón ánh nắng mặt trời. [[|Qua kẽ lá, mầm non thấy mưa phùn lất phất, lá vàng rơi đầy mặt đất, rừng cây thưa thớt và im ắng.|Thiếu cảnh cuối đông ở khổ 2 – nội dung phải nói đủ cả bài thơ.]] Khi mùa xuân gõ cửa, những mầm cây nhỏ bé bắt đầu cựa mình thức giấc. [[Cảnh vật xung quanh|Trăm ngọn suối reo mừng, ngàn chim muông hát ca vang dậy, cảnh vật|Thêm hình ảnh trong thơ (suối reo, chim hát) làm dẫn chứng.]] như bừng sáng, tràn ngập niềm vui của muôn loài. Em thích nhất [[hình ảnh|khổ thơ cuối, khi|]] mầm non vươn lên mạnh mẽ sau những ngày tháng âm thầm ẩn mình trong giá rét[[|: “Mầm non vừa nghe thấy / Vội bật chiếc vỏ rơi / Nó đứng dậy giữa trời / Khoác áo màu xanh biếc.”|Nói “em thích nhất” thì chép khổ thơ ngay sau đó làm dẫn chứng, không để xa xuống dưới.]]. [[Hình ảnh ấy khiến em liên tưởng đến những bạn nhỏ đang lớn lên, chăm chỉ học tập và nuôi dưỡng ước mơ của mình. Khi đọc bài thơ, em cảm nhận được sức sống mãnh liệt, sự kiên trì và niềm hi vọng ẩn chứa trong những chồi non bé nhỏ.||Hai câu cảm xúc này hay – chuyển xuống sau câu nhân hóa: nói về câu thơ, hình ảnh (ý 3) trước, cảm xúc (ý 4) sau.]] [[“Mầm non vừa nghe thấy / Vội bật chiếc vỏ rơi / Nó đứng dậy giữa trời / Khoác áo màu xanh biếc.” Khổ thơ trên cho em thấy sự phát triển của mầm non, lúc mầm non vừa trưởng thành, khôn lớn.||Khổ thơ đã chép lên trên. Câu “Khổ thơ trên…” lặp “mầm non”, mà mầm mới nhú chứ chưa “trưởng thành, khôn lớn”. Cô nhắc: dòng viết tiếp sau khổ thơ phải lùi 1 ô.]] Không những thế[[|,|Thêm dấu phẩy sau “Không những thế”.]] tác giả Võ Quảng còn khéo léo sử dụng biện pháp tu từ nhân hóa[[|: mầm non cũng biết “mắt lim dim”, biết “đứng dậy”, “khoác áo” như một em bé|Nêu từ ngữ nhân hóa trong thơ làm dẫn chứng.]], [[làm cho câu thơ trở nên sinh động hơn|khiến cảnh vật trong bài thơ trở nên gần gũi, sinh động và có hồn hơn|Cô đã chữa: nhân hóa làm cả cảnh vật “có hồn”, không chỉ câu thơ.]]. [[|Hình ảnh mầm non ấy khiến em liên tưởng đến những bạn nhỏ đang lớn lên, chăm chỉ học tập và nuôi dưỡng ước mơ của mình. Đọc bài thơ, em cảm nhận được sức sống mãnh liệt, sự kiên trì và niềm hi vọng ẩn chứa trong những chồi non bé nhỏ.|]] Em tự nhủ sẽ chăm sóc cây cối, bảo vệ thiên nhiên để môi trường luôn xanh tươi, trong lành. “Mầm non” sẽ mãi là bài thơ em yêu thích bởi những vần thơ trong trẻo đã gieo vào lòng em tình yêu thiên nhiên và niềm tin vào những điều tốt đẹp.',
      praise: [
        'Mở đoạn hay: dẫn dắt từ mùa xuân rồi mới giới thiệu tên bài thơ, tác giả.',
        'Từ ngữ đẹp, giàu hình ảnh: “mùa xuân gõ cửa”, “cựa mình thức giấc”, “âm thầm ẩn mình trong giá rét”, “vần thơ trong trẻo”.',
        'Chép đúng khổ thơ em thích, nhận ra biện pháp nhân hóa; có liên tưởng, liên hệ bản thân và câu kết hay.',
      ],
      improve: [
        'Thứ tự: “Em thích nhất…” → chép ngay khổ thơ → nhân hóa → rồi mới đến cảm xúc.',
        'Nói về bài thơ thì dùng hình ảnh có trong thơ (mầm nằm nép trong vỏ, mưa phùn, lá rụng, suối reo, chim hát), không tả theo ý mình.',
        'Nêu nhân hóa phải chỉ ra từ ngữ: mắt lim dim, đứng dậy, khoác áo.',
        'Trình bày: dòng viết tiếp sau khổ thơ lùi 1 ô (cô đã nhắc); dấu phẩy sau “Không những thế”; chính tả “chồi”; còn khoảng 12 chỗ gạch xóa.',
      ],
    },
    sentences: [
      { t: 'Mỗi khi mùa xuân về, đất trời như bừng tỉnh sau những ngày đông lạnh giá, em lại nhớ đến bài thơ “Mầm non” của nhà thơ Võ Quảng.', f: 0 },
      { t: 'Bài thơ đã vẽ nên trước mắt em một bức tranh thiên nhiên lúc đông tàn, xuân đến thật tươi đẹp và tràn đầy sức sống.', f: 1 },
      { t: 'Dưới vỏ một cành bàng, mầm non nho nhỏ còn nằm nép lặng im, chờ đợi ngày được đón ánh nắng mặt trời.', f: 1 },
      { t: 'Qua kẽ lá, mầm non thấy mưa phùn lất phất, lá vàng rơi đầy mặt đất, rừng cây thưa thớt và im ắng.', f: 1 },
      { t: 'Khi mùa xuân gõ cửa, những mầm cây nhỏ bé bắt đầu cựa mình thức giấc.', f: 1 },
      { t: 'Trăm ngọn suối reo mừng, ngàn chim muông hát ca vang dậy, cảnh vật như bừng sáng, tràn ngập niềm vui của muôn loài.', f: 1 },
      { t: 'Em thích nhất khổ thơ cuối, khi mầm non vươn lên mạnh mẽ sau những ngày tháng âm thầm ẩn mình trong giá rét: “Mầm non vừa nghe thấy / Vội bật chiếc vỏ rơi / Nó đứng dậy giữa trời / Khoác áo màu xanh biếc.”', f: 2 },
      { t: 'Không những thế, tác giả Võ Quảng còn khéo léo sử dụng biện pháp tu từ nhân hóa: mầm non cũng biết “mắt lim dim”, biết “đứng dậy”, “khoác áo” như một em bé, khiến cảnh vật trong bài thơ trở nên gần gũi, sinh động và có hồn hơn.', f: 2 },
      { t: 'Hình ảnh mầm non ấy khiến em liên tưởng đến những bạn nhỏ đang lớn lên, chăm chỉ học tập và nuôi dưỡng ước mơ của mình.', f: 3 },
      { t: 'Đọc bài thơ, em cảm nhận được sức sống mãnh liệt, sự kiên trì và niềm hi vọng ẩn chứa trong những chồi non bé nhỏ.', f: 3 },
      { t: 'Em tự nhủ sẽ chăm sóc cây cối, bảo vệ thiên nhiên để môi trường luôn xanh tươi, trong lành.', f: 4 },
      { t: '“Mầm non” sẽ mãi là bài thơ em yêu thích bởi những vần thơ trong trẻo đã gieo vào lòng em tình yêu thiên nhiên và niềm tin vào những điều tốt đẹp.', f: 4 },
    ],
    cloze: [
      [0, 'đông lạnh giá'],
      [1, 'tràn đầy sức sống'],
      [2, 'nằm nép lặng im'],
      [3, 'mưa phùn lất phất'],
      [4, 'cựa mình thức giấc'],
      [5, 'hát ca vang dậy'],
      [6, 'âm thầm ẩn mình'],
      [7, 'có hồn'],
      [8, 'nuôi dưỡng ước mơ'],
      [9, 'sức sống mãnh liệt'],
      [11, 'trong trẻo'],
    ],
    missing: [],
    fixes: [
      {
        before: 'Bài thơ đã vẽ nên trước mắt em một bức tranh thiên nhiên mùa xuân thật tươi đẹp.',
        after: 'Bài thơ đã vẽ nên trước mắt em một bức tranh thiên nhiên lúc đông tàn, xuân đến thật tươi đẹp.',
        why: 'Bài thơ tả cảnh cuối đông (mưa phùn, lá rụng, rừng thưa) rồi mới đến mùa xuân – nói đủ cả hai cảnh.',
      },
      {
        before: 'Những trồi non xanh biếc như đang say ngủ, khẽ nép mình chờ đợi ngày được đón ánh nắng mặt trời.',
        after: 'Dưới vỏ một cành bàng, mầm non nho nhỏ còn nằm nép lặng im, chờ đợi ngày được đón ánh nắng mặt trời.',
        why: 'Viết đúng “chồi”. Mầm lúc này còn nằm trong vỏ, chưa “xanh biếc” → dùng đúng hình ảnh trong thơ.',
      },
      {
        before: 'Cảnh vật xung quanh như bừng sáng, tràn ngập niềm vui của muôn loài.',
        after: 'Trăm ngọn suối reo mừng, ngàn chim muông hát ca vang dậy, cảnh vật như bừng sáng, tràn ngập niềm vui của muôn loài.',
        why: 'Thêm hình ảnh có trong bài thơ (suối reo, chim hát) để câu văn có dẫn chứng.',
      },
      {
        before: 'Em thích nhất hình ảnh mầm non vươn lên mạnh mẽ. (Mấy câu sau mới chép khổ thơ.)',
        after: 'Em thích nhất khổ thơ cuối, khi mầm non vươn lên mạnh mẽ…: “Mầm non vừa nghe thấy / Vội bật chiếc vỏ rơi…”',
        why: 'Nói “em thích nhất” thì chép ngay câu thơ, khổ thơ em thích làm dẫn chứng.',
      },
      {
        before: 'Khổ thơ trên cho em thấy sự phát triển của mầm non, lúc mầm non vừa trưởng thành, khôn lớn.',
        after: 'Em thích nhất khổ thơ cuối, khi mầm non vươn lên mạnh mẽ sau những ngày tháng âm thầm ẩn mình trong giá rét.',
        why: 'Câu cũ lặp “mầm non” hai lần, và mầm mới nhú chứ chưa “trưởng thành, khôn lớn”.',
      },
      {
        before: 'Tác giả còn khéo léo sử dụng biện pháp tu từ nhân hóa, làm cho câu thơ trở nên sinh động hơn.',
        after: 'Tác giả còn khéo léo sử dụng biện pháp tu từ nhân hóa: mầm non cũng biết “mắt lim dim”, biết “đứng dậy”, “khoác áo”…, khiến cảnh vật trong bài thơ trở nên gần gũi, sinh động và có hồn hơn.',
        why: 'Nêu nhân hóa thì chỉ ra từ ngữ nhân hóa trong thơ. Phần cuối câu là lời cô giáo đã chữa.',
      },
      {
        before: 'Không những thế tác giả Võ Quảng còn khéo léo…',
        after: 'Không những thế, tác giả Võ Quảng còn khéo léo…',
        why: 'Sau từ nối “Không những thế” cần dấu phẩy.',
      },
      {
        before: 'Khi đọc bài thơ, em cảm nhận được sức sống mãnh liệt… (viết TRƯỚC khi chép khổ thơ)',
        after: 'Chép khổ thơ, nói về nhân hóa xong → mới viết: “Đọc bài thơ, em cảm nhận được sức sống mãnh liệt…”',
        why: 'Đúng thứ tự dàn ý: ý 3 câu thơ, hình ảnh em thích → ý 4 cảm xúc.',
      },
    ],
  },
  {
    id: 'tttvd',
    title: 'Ma-ri Quy-ri – Những trí tuệ vĩ đại (bài của Ngân)',
    outline: 'nhan-vat',
    source: 'Bài kiểm tra Viết của Ngân 13/11/2026 – đã sửa (đề SGK TV5 KNTT, Bài 19: Viết đoạn văn giới thiệu một nhân vật trong cuốn sách em đã đọc)',
    passage: 'ma-ri-quy-ri',
    priority: true,
    original: {
      date: '13/11/2026',
      text: '[[Quyển sách “Những trí tuệ vĩ đại” – Bộ sách kể về một số nhà khoa học nổi tiếng thế giới.|Bộ sách “Những trí tuệ vĩ đại” kể về cuộc đời của nhiều nhà khoa học nổi tiếng thế giới.|Câu chưa trọn ý (thiếu “là” hoặc động từ “kể”). Lúc “quyển sách”, lúc “bộ sách” → gọi thống nhất. Không viết hoa chữ “Bộ” giữa câu.]] Trong đó, nhân vật [[mà để lại nhiều ấn tượng nhất cho em|để lại cho em ấn tượng sâu sắc nhất|“Nhiều” và “nhất” không dùng cùng nhau (lỗi này em đã gặp ở bài Hoa cúc trắng).]] là [[Ma-ri-Quy-ri|nhà khoa học Ma-ri Quy-ri|Viết tên đúng: Ma-ri Quy-ri (giữa họ và tên là dấu cách, không phải gạch nối).]]. [[Ma-ri-Quy-ri|Ma-ri Quy-ri|]] sinh năm 1867 tại đất nước Ba Lan xinh đẹp. Ngay từ khi còn nhỏ, bà đã rất ham đọc sách và học giỏi môn toán, môn [[vật lý|vật lí|]]. Ngày ấy, [[Phụ nữ|phụ nữ|Không viết hoa chữ P giữa câu.]] ở quê hương bà không được phép học đại học, nhưng vì ước mơ trở thành nhà khoa học, bà đã dũng cảm sang tận nước Pháp để học tập. Dù [[lúc đó cuộc sống của bà|cuộc sống lúc đó|]] rất khó khăn và thiếu thốn, bà vẫn kiên trì thức khuya dậy sớm để nghiên cứu trong phòng thí nghiệm. [[Ngày ngày, bà cùng chồng tìm ra nhiều chất phóng xạ, Bà đã tìm ra hai nguyên tố khoa học kỳ diệu là Polonium và Radium có khả năng phát sáng lung linh trong bóng tối.|Bà cùng chồng miệt mài nghiên cứu các chất phóng xạ và tìm ra hai nguyên tố hóa học mới là pô-lô-ni và ra-đi; chất ra-đi còn có thể phát ra ánh sáng xanh mờ trong bóng tối.|Không thể “ngày ngày tìm ra” chất mới → “miệt mài nghiên cứu”. Sau dấu phẩy không viết hoa “Bà” (cô đã đánh dấu). Viết “nguyên tố hóa học”; tên nước ngoài viết phiên âm: pô-lô-ni, ra-đi. Chỉ ra-đi phát sáng, và chỉ là ánh sáng mờ.]] [[Bà đã nhận tới hai giải Nô-ben Vật Lý và Khoa học.|Bà là người phụ nữ đầu tiên nhận giải Nô-ben và là người đầu tiên nhận tới hai giải Nô-ben: giải Vật lí và giải Hóa học.|Sai kiến thức: không có giải Nô-ben “Khoa học” – hai giải của bà là Vật lí (1903) và Hóa học (1911).]] Không chỉ giỏi giang, [[Ma-ri-Quy-ri|Ma-ri Quy-ri|]] còn có một trái tim nhân hậu[[,|:|Dấu hai chấm báo hiệu phần giải thích ngay sau.]] bà đã chế tạo những chiếc xe chụp X-quang lưu động để cứu chữa cho [[các chú bộ đội|những người lính|“Chú bộ đội” là cách gọi bộ đội Việt Nam; bà giúp những người lính ở châu Âu trong Chiến tranh thế giới thứ nhất.]] bị thương. [[|Do nhiều năm làm việc với chất phóng xạ, bà bị bệnh nặng và qua đời năm 1934, nhưng những phát minh của bà vẫn còn giúp ích cho con người đến hôm nay.|Cô yêu cầu: “Bổ sung về sự ra đi của bà”.]] Tìm hiểu về cuộc đời của [[Ma-ri-Quy-ri|Ma-ri Quy-ri|]], em học được rằng chỉ cần có ước mơ, sự chăm chỉ và lòng kiên trì thì con gái cũng có thể làm nên những điều phi thường. [[|Em vô cùng khâm phục và biết ơn nhà khoa học tài năng, nhân hậu ấy.|Kết đoạn nên nói rõ cảm xúc của em với nhân vật.]] Em tự hứa sẽ [[học thật giỏi|chăm chỉ học tập|]] mỗi ngày để sau này có thể khám phá thật nhiều điều bổ ích cho cuộc sống giống như bà [[Ma-ri-Quy-ri|Ma-ri Quy-ri|]]. [[Còn nhiều điều thú vị ở trong cuốn sách này lắm, các bạn hãy tìm đọc bộ sách này nhé.|Cuốn sách còn rất nhiều điều thú vị, các bạn hãy tìm đọc nhé!|Lặp “sách này” hai lần; “lắm” là lời nói, viết văn nên gọn hơn.]]',
      praise: [
        'Đủ ba phần: giới thiệu sách và nhân vật → đặc điểm nổi bật → bài học, liên hệ bản thân.',
        'Nêu được hai phẩm chất (ham học, kiên trì vượt khó và nhân hậu), mỗi phẩm chất có dẫn chứng cụ thể.',
        'Câu kết khích lệ các bạn tìm đọc sách – đúng yêu cầu của bài.',
      ],
      improve: [
        'Đề yêu cầu MỘT đoạn văn: viết liền, không xuống dòng thành 4 đoạn.',
        'Kiểm tra kiến thức: giải Nô-ben Vật lí và Hóa học; bổ sung sự ra đi của bà (cô yêu cầu).',
        'Viết đúng tên riêng: Ma-ri Quy-ri; không viết hoa giữa câu (Bộ, Phụ nữ, Bà sau dấu phẩy).',
        'Không dùng “nhiều … nhất”; tránh lặp từ (“sách này”, “Ma-ri-Quy-ri” 5 lần → thay bằng “bà”).',
      ],
    },
    sentences: [
      { t: 'Bộ sách “Những trí tuệ vĩ đại” kể về cuộc đời của nhiều nhà khoa học nổi tiếng thế giới.', f: 0 },
      { t: 'Trong đó, nhân vật để lại cho em ấn tượng sâu sắc nhất là nhà khoa học Ma-ri Quy-ri.', f: 0 },
      { t: 'Ma-ri Quy-ri sinh năm 1867 tại đất nước Ba Lan xinh đẹp.', f: 1 },
      { t: 'Ngay từ khi còn nhỏ, bà đã rất ham đọc sách và học giỏi môn toán, môn vật lí.', f: 1 },
      { t: 'Ngày ấy, phụ nữ ở quê hương bà không được phép học đại học, nhưng vì ước mơ trở thành nhà khoa học, bà đã dũng cảm sang tận nước Pháp để học tập.', f: 2 },
      { t: 'Dù cuộc sống lúc đó rất khó khăn và thiếu thốn, bà vẫn kiên trì thức khuya dậy sớm để nghiên cứu trong phòng thí nghiệm.', f: 2 },
      { t: 'Bà cùng chồng miệt mài nghiên cứu các chất phóng xạ và tìm ra hai nguyên tố hóa học mới là pô-lô-ni và ra-đi; chất ra-đi còn có thể phát ra ánh sáng xanh mờ trong bóng tối.', f: 2 },
      { t: 'Bà là người phụ nữ đầu tiên nhận giải Nô-ben và là người đầu tiên nhận tới hai giải Nô-ben: giải Vật lí và giải Hóa học.', f: 2 },
      { t: 'Không chỉ giỏi giang, Ma-ri Quy-ri còn có một trái tim nhân hậu: bà đã chế tạo những chiếc xe chụp X-quang lưu động để cứu chữa cho những người lính bị thương.', f: 2 },
      { t: 'Do nhiều năm làm việc với chất phóng xạ, bà bị bệnh nặng và qua đời năm 1934, nhưng những phát minh của bà vẫn còn giúp ích cho con người đến hôm nay.', f: 3 },
      { t: 'Tìm hiểu về cuộc đời của Ma-ri Quy-ri, em học được rằng chỉ cần có ước mơ, sự chăm chỉ và lòng kiên trì thì con gái cũng có thể làm nên những điều phi thường.', f: 3 },
      { t: 'Em vô cùng khâm phục và biết ơn nhà khoa học tài năng, nhân hậu ấy.', f: 4 },
      { t: 'Em tự hứa sẽ chăm chỉ học tập mỗi ngày để sau này có thể khám phá thật nhiều điều bổ ích cho cuộc sống giống như bà Ma-ri Quy-ri.', f: 4 },
      { t: 'Cuốn sách còn rất nhiều điều thú vị, các bạn hãy tìm đọc nhé!', f: 4 },
    ],
    cloze: [
      [1, 'ấn tượng sâu sắc nhất'],
      [3, 'ham đọc sách'],
      [4, 'dũng cảm'],
      [5, 'thức khuya dậy sớm'],
      [6, 'pô-lô-ni và ra-đi', ['pô lô ni và ra đi', 'Pô-lô-ni và Ra-đi']],
      [7, 'giải Hóa học', ['giải Hoá học', 'giải hóa học', 'giải hoá học']],
      [8, 'trái tim nhân hậu'],
      [9, 'năm 1934', ['1934']],
      [10, 'những điều phi thường'],
      [13, 'tìm đọc'],
    ],
    missing: [],
    fixes: [
      {
        before: 'Quyển sách “Những trí tuệ vĩ đại” – Bộ sách kể về một số nhà khoa học nổi tiếng thế giới.',
        after: 'Bộ sách “Những trí tuệ vĩ đại” kể về cuộc đời của nhiều nhà khoa học nổi tiếng thế giới.',
        why: 'Câu cũ chưa trọn ý, lại gọi lúc “quyển sách” lúc “bộ sách”. Câu mới đủ ý và gọi thống nhất.',
      },
      {
        before: 'Nhân vật mà để lại nhiều ấn tượng nhất cho em là Ma-ri-Quy-ri.',
        after: 'Nhân vật để lại cho em ấn tượng sâu sắc nhất là nhà khoa học Ma-ri Quy-ri.',
        why: '“Nhiều” và “nhất” không dùng cùng nhau. Tên viết đúng: Ma-ri Quy-ri.',
      },
      {
        before: 'Bà đã nhận tới hai giải Nô-ben Vật Lý và Khoa học.',
        after: 'Bà là người phụ nữ đầu tiên nhận giải Nô-ben và là người đầu tiên nhận tới hai giải Nô-ben: giải Vật lí và giải Hóa học.',
        why: 'Sai kiến thức: hai giải của bà là Vật lí và Hóa học, không có giải “Khoa học”.',
      },
      {
        before: 'Ngày ngày, bà cùng chồng tìm ra nhiều chất phóng xạ.',
        after: 'Bà cùng chồng miệt mài nghiên cứu các chất phóng xạ.',
        why: 'Không thể “ngày ngày tìm ra” chất mới. “Miệt mài nghiên cứu” vừa đúng, vừa cho thấy bà chăm chỉ.',
      },
      {
        before: 'Bà đã tìm ra hai nguyên tố khoa học kỳ diệu là Polonium và Radium có khả năng phát sáng lung linh trong bóng tối.',
        after: 'Bà tìm ra hai nguyên tố hóa học mới là pô-lô-ni và ra-đi; chất ra-đi còn có thể phát ra ánh sáng xanh mờ trong bóng tối.',
        why: 'Viết “nguyên tố hóa học”, tên nước ngoài viết phiên âm. Chỉ ra-đi phát sáng, và chỉ là ánh sáng mờ.',
      },
      {
        before: 'Bà đã chế tạo những chiếc xe chụp X-quang lưu động để cứu chữa cho các chú bộ đội bị thương.',
        after: 'Bà đã chế tạo những chiếc xe chụp X-quang lưu động để cứu chữa cho những người lính bị thương.',
        why: '“Chú bộ đội” là cách gọi bộ đội Việt Nam; bà giúp người lính ở châu Âu.',
      },
      {
        before: '(Không nói gì về cuối đời của bà.)',
        after: 'Do nhiều năm làm việc với chất phóng xạ, bà bị bệnh nặng và qua đời năm 1934, nhưng những phát minh của bà vẫn còn giúp ích cho con người đến hôm nay.',
        why: 'Cô yêu cầu bổ sung về sự ra đi của bà: cho thấy bà cống hiến cả cuộc đời cho khoa học.',
      },
      {
        before: 'Còn nhiều điều thú vị ở trong cuốn sách này lắm, các bạn hãy tìm đọc bộ sách này nhé.',
        after: 'Cuốn sách còn rất nhiều điều thú vị, các bạn hãy tìm đọc nhé!',
        why: 'Câu cũ lặp “sách này” hai lần; câu mới gọn mà vẫn khích lệ bạn đọc.',
      },
    ],
  },
  // ===== 4 bài mẫu Học kì II (SGK Tiếng Việt 5 Tập 2 – KNTT) =====
  {
    id: 'hk2-tn',
    title: 'HK2 – Tả cô giáo chủ nhiệm lớp 5',
    outline: 'ta-nguoi',
    source: 'HK2 · SGK Tiếng Việt 5 Tập 2 (Bài 1–8: Tả người)',
    sentences: [
      { t: 'Trong những năm tháng tiểu học, người để lại trong em nhiều ấn tượng sâu sắc nhất là cô Minh – cô giáo chủ nhiệm lớp 5 của em.', f: 0 },
      { t: 'Cô năm nay ngoài ba mươi tuổi, dáng người thanh mảnh trong tà áo dài màu xanh thiên thanh dịu mắt.', f: 1 },
      { t: 'Khuôn mặt cô hiền hậu, nổi bật với đôi mắt sáng ấm áp và nụ cười tươi như nắng sớm.', f: 1 },
      { t: 'Không chỉ giản dị, cô còn vô cùng tận tâm và kiên nhẫn với từng học sinh.', f: 2 },
      { t: 'Giọng giảng bài của cô trong trẻo, truyền cảm khiến những bài toán khó cũng trở nên dễ hiểu hơn.', f: 2 },
      { t: 'Em nhớ nhất lần em bị ốm phải nghỉ học mấy ngày, cô đã nán lại sau giờ tan trường để giảng lại bài và động viên em rất nhẹ nhàng.', f: 3 },
      { t: 'Em vô cùng yêu quý và biết ơn cô, em tự hứa sẽ chăm chỉ học tập thật tốt để không phụ lòng dạy dỗ của cô.', f: 4 },
    ],
    cloze: [
      [0, 'ấn tượng sâu sắc'],
      [1, 'dáng người thanh mảnh'],
      [2, 'nụ cười tươi như nắng sớm'],
      [3, 'tận tâm và kiên nhẫn'],
      [5, 'nán lại sau giờ tan trường'],
      [6, 'chăm chỉ học tập'],
    ],
    missing: [],
  },
  {
    id: 'hk2-sv',
    title: 'HK2 – Cảm xúc về ngày Hội khoẻ Phù Đổng',
    outline: 'su-viec',
    source: 'HK2 · SGK Tiếng Việt 5 Tập 2 (Bài 9–12: Cảm xúc về sự việc)',
    sentences: [
      { t: 'Một trong những sự việc để lại trong em nhiều cảm xúc đẹp nhất là ngày Hội khoẻ Phù Đổng được tổ chức tại sân trường em vào tháng Ba vừa qua.', f: 0 },
      { t: 'Ngay từ sáng sớm, sân trường đã rực rỡ cờ hoa và rộn ràng tiếng trống, tiếng reo hò cổ vũ của các lớp.', f: 1 },
      { t: 'Các vận động viên nhí hăng hái tranh tài ở nhiều môn như chạy tiếp sức, kéo co và nhảy bao bố.', f: 1 },
      { t: 'Ấn tượng nhất với em là trận chung kết kéo co khi cả lớp em nắm chặt dây, đồng lòng kéo hết sức giữa tiếng hò reo vang dội của các bạn.', f: 2 },
      { t: 'Tham gia ngày hội, em cảm thấy vô cùng hồi hộp, vui sướng và thêm hiểu ý nghĩa lớn lao của tinh thần đoàn kết.', f: 3 },
      { t: 'Ngày Hội khoẻ Phù Đổng thật sự là một kỉ niệm khó quên, em mong nhà trường sẽ tổ chức thêm nhiều hoạt động bổ ích như vậy.', f: 4 },
    ],
    cloze: [
      [0, 'Hội khoẻ Phù Đổng'],
      [1, 'rực rỡ cờ hoa'],
      [3, 'đồng lòng kéo hết sức'],
      [4, 'tinh thần đoàn kết'],
      [5, 'kỉ niệm khó quên'],
    ],
    missing: [],
  },
  {
    id: 'hk2-tt',
    title: 'HK2 – Tán thành lập Câu lạc bộ Đọc sách',
    outline: 'tan-thanh',
    source: 'HK2 · SGK Tiếng Việt 5 Tập 2 (Bài 19 tr. 100: Nêu ý kiến tán thành)',
    sentences: [
      { t: 'Em hoàn toàn tán thành với việc thành lập Câu lạc bộ Đọc sách trong nhà trường vì đây là hoạt động vô cùng thiết thực và bổ ích.', f: 0 },
      { t: 'Trước hết, tham gia câu lạc bộ giúp chúng em rèn thói quen đọc sách mỗi ngày và mở rộng thêm nhiều kiến thức thú vị ngoài sách giáo khoa.', f: 1 },
      { t: 'Bên cạnh đó, đây còn là nơi để các bạn cùng sở thích chia sẻ cảm nhận về những cuốn sách hay, giúp khả năng diễn đạt và viết văn tiến bộ rõ rệt.', f: 2 },
      { t: 'Thực tế ở lớp em cho thấy, từ khi có góc thư viện nhỏ, nhiều bạn đã bớt xem điện thoại vào giờ ra chơi mà say sưa đọc truyện cùng nhau.', f: 3 },
      { t: 'Vì những lợi ích tuyệt vời ấy, em rất ủng hộ việc thành lập Câu lạc bộ Đọc sách và mong các bạn sẽ nhiệt tình tham gia.', f: 4 },
    ],
    cloze: [
      [0, 'hoàn toàn tán thành'],
      [1, 'thói quen đọc sách'],
      [2, 'chia sẻ cảm nhận'],
      [3, 'bớt xem điện thoại'],
      [4, 'nhiệt tình tham gia'],
    ],
    missing: [],
  },
  {
    id: 'hk2-pd',
    title: 'HK2 – Phản đối hành vi xả rác bừa bãi',
    outline: 'phan-doi',
    source: 'HK2 · SGK Tiếng Việt 5 Tập 2 (Bài 27–30: Nêu ý kiến phản đối)',
    sentences: [
      { t: 'Hiện nay, tình trạng xả rác bừa bãi nơi công cộng vẫn còn diễn ra ở một số nơi và em hoàn toàn phản đối hành vi thiếu ý thức này.', f: 0 },
      { t: 'Trước hết, rác thải vứt bừa bãi làm mất vẻ đẹp cảnh quan và gây ô nhiễm nghiêm trọng nguồn đất, nguồn nước cũng như không khí.', f: 1 },
      { t: 'Không chỉ vậy, những bãi rác bốc mùi hôi thối còn trở thành nơi trú ngụ của ruồi muỗi, dễ phát sinh dịch bệnh ảnh hưởng trực tiếp đến sức khoẻ con người.', f: 2 },
      { t: 'Chẳng hạn, sau mỗi buổi tan tầm hay lễ hội ở công viên, nhiều túi ni-lông và vỏ chai nhựa bị vứt ngổn ngang ngay cạnh thùng rác khiến ai nhìn cũng thấy rất buồn.', f: 3 },
      { t: 'Mỗi chúng ta cần bỏ rác đúng nơi quy định và nhắc nhở mọi người cùng giữ gìn vệ sinh để môi trường luôn xanh, sạch, đẹp.', f: 4 },
    ],
    cloze: [
      [0, 'hoàn toàn phản đối'],
      [1, 'ô nhiễm nghiêm trọng'],
      [2, 'sức khoẻ con người'],
      [3, 'ngay cạnh thùng rác'],
      [4, 'bỏ rác đúng nơi quy định'],
    ],
    missing: [],
  },
  // ===== 2 bài mẫu mở rộng bám sát đề VBT Tiếng Việt 5 Tập 2 (tr. 89, 96, 108) =====
  {
    id: 'hk2-bt',
    title: 'HK2 (VBT) – Tả một người bạn thân thiết lớp 5',
    outline: 'ta-nguoi',
    source: 'HK2 · VBT Tiếng Việt 5 Tập 2 (tr. 89 & Đề Cuối năm tr. 108)',
    sentences: [
      { t: 'Suốt những năm học tiểu học, người bạn thân thiết gắn bó với em nhất là Minh Anh – bạn cùng bàn ở lớp 5.', f: 0 },
      { t: 'Minh Anh có dáng người nhỏ nhắn, nhanh nhẹn cùng mái tóc đen buộc cao gọn gàng.', f: 1 },
      { t: 'Nổi bật trên khuôn mặt bầu bĩnh của bạn là đôi mắt tròn long lanh và nụ cười tươi tắn luôn thường trực.', f: 1 },
      { t: 'Bạn không chỉ học giỏi đều các môn mà còn rất hoà đồng, sẵn lòng giúp đỡ mọi người xung quanh.', f: 2 },
      { t: 'Mỗi giờ ra chơi, bạn thường kiên nhẫn giảng lại những bài toán khó cho các bạn trong tổ một cách nhẹ nhàng.', f: 2 },
      { t: 'Em nhớ nhất lần em quên mang hộp bút màu vào tiết Mĩ thuật, Minh Anh đã vui vẻ chia đôi bộ màu mới tinh của bạn để hai đứa cùng vẽ.', f: 3 },
      { t: 'Sắp chia tay mái trường tiểu học rồi, em rất quý mến Minh Anh và mong tình bạn đẹp của chúng em sẽ mãi bền chặt.', f: 4 },
    ],
    cloze: [
      [0, 'người bạn thân thiết'],
      [1, 'dáng người nhỏ nhắn'],
      [2, 'nụ cười tươi tắn'],
      [3, 'sẵn lòng giúp đỡ'],
      [5, 'chia đôi bộ màu mới tinh'],
      [6, 'mãi bền chặt'],
    ],
    missing: [],
  },
  {
    id: 'hk2-qv',
    title: 'HK2 (VBT) – Phản đối ăn quà vặt ngoài cổng trường',
    outline: 'phan-doi',
    source: 'HK2 · VBT Tiếng Việt 5 Tập 2 (Bài 27 tr. 96)',
    sentences: [
      { t: 'Hiện nay, hiện tượng một số bạn học sinh mua đồ ăn vặt bày bán ngoài cổng trường vẫn còn xảy ra và em hoàn toàn phản đối thói quen này.', f: 0 },
      { t: 'Trước hết, nhiều loại đồ ăn vặt ở vỉa hè không rõ nguồn gốc, không được che đậy kĩ nên rất dễ nhiễm bụi bẩn và gây ngộ độc thực phẩm.', f: 1 },
      { t: 'Bên cạnh đó, việc tụ tập mua bán ngay trước cổng trường vào giờ tan học còn gây cản trở giao thông và để lại nhiều vỏ túi rác bừa bãi.', f: 2 },
      { t: 'Chẳng hạn, gần đây báo đài từng cảnh báo nhiều trường hợp học sinh bị đau bụng, buồn nôn sau khi ăn những món đồ chiên rán không đảm bảo vệ sinh bán rong trước cổng trường.', f: 3 },
      { t: 'Mỗi học sinh cần nói không với đồ ăn vặt không rõ nguồn gốc và mang theo đồ ăn nhẹ sạch sẽ từ nhà để bảo vệ sức khoẻ cho chính mình.', f: 4 },
    ],
    cloze: [
      [0, 'hoàn toàn phản đối'],
      [1, 'không rõ nguồn gốc'],
      [2, 'cản trở giao thông'],
      [3, 'không đảm bảo vệ sinh'],
      [4, 'bảo vệ sức khoẻ'],
    ],
    missing: [],
  },
  // ===== Bài mẫu theo đề Tài liệu Thùy Giang Edu (tr. 38) =====
  {
    id: 'hk2-nk',
    title: 'HK2 (Thùy Giang) – Sự nghiêm khắc của bố mẹ, nên hay không?',
    outline: 'tan-thanh',
    source: 'HK2 · Tài liệu TV5 – Thùy Giang Edu (tr. 38)',
    sentences: [
      { t: 'Về vấn đề bố mẹ có nên nghiêm khắc với con cái hay không, em hoàn toàn tán thành sự nghiêm khắc đúng mực của bố mẹ.', f: 0 },
      { t: 'Trước hết, sự nghiêm khắc giúp chúng em rèn luyện tính kỉ luật, biết tự giác học tập và sinh hoạt đúng giờ giấc.', f: 1 },
      { t: 'Bên cạnh đó, những lời nhắc nhở nghiêm túc của bố mẹ còn giúp chúng em sớm nhận ra lỗi sai để kịp thời sửa chữa, tránh hình thành thói quen xấu.', f: 2 },
      { t: 'Thực tế ở nhà em, nhờ mẹ luôn nghiêm khắc quy định giờ học bài xong mới được xem ti vi nên em đã rèn được thói quen làm bài tập đầy đủ mỗi tối.', f: 3 },
      { t: 'Vì vậy, em hiểu rằng sự nghiêm khắc đi cùng tình yêu thương chính là món quà quý giúp chúng em trưởng thành và nên người.', f: 4 },
    ],
    cloze: [
      [0, 'sự nghiêm khắc đúng mực'],
      [1, 'rèn luyện tính kỉ luật'],
      [2, 'kịp thời sửa chữa'],
      [3, 'thói quen làm bài tập'],
      [4, 'đi cùng tình yêu thương'],
    ],
    missing: [],
  },
];

export const SAMPLE_MAP: Record<string, Sample> = Object.fromEntries(SAMPLES.map((s) => [s.id, s]));

/**
 * Bài thực hành không đi kèm bài mẫu – phụ huynh gửi thêm truyện để bé luyện.
 * Đọc truyện (mã bài đọc trong PASSAGES) → chọn nội dung cho từng ý của dàn ý → viết đoạn văn → so với đoạn văn tham khảo.
 */
export interface Practice {
  /** Mã ngắn không dấu – câu hỏi sinh ra có mã `vd-th-<id>-…` */
  id: string;
  /** Tên truyện */
  title: string;
  outline: OutlineId;
  source: string;
  passage: string;
  /** Mỗi ý (f = 0–4) một câu trắc nghiệm chọn nội dung */
  plan: { f: number; prompt: string; options: string[]; answer: number; explain: string }[];
  /** Đoạn văn tham khảo: mỗi dòng một ý, thứ tự 1–5 */
  sample: string;
}

export const PRACTICES: Practice[] = [];

export const LEVELS = [
  { n: 1, emoji: '🔍', name: 'Nhận diện ý' },
  { n: 2, emoji: '🧩', name: 'Sắp xếp' },
  { n: 3, emoji: '✏️', name: 'Điền từ' },
  { n: 4, emoji: '📝', name: 'Viết theo mẫu câu' },
  { n: 5, emoji: '🧠', name: 'Viết theo trí nhớ' },
  { n: 6, emoji: '📖', name: 'Đọc truyện – lập dàn ý – viết' },
] as const;
/** Bậc học bài mẫu (hiện trên thẻ bài mẫu) và bậc thực hành (hiện ở mục Bài thực hành) */
export const SAMPLE_LEVELS = [1, 2, 3, 5] as const;
export const PRACTICE_LEVELS = [4, 6] as const;

const TOPIC = 'tv-doan-van' as const;

/** "Ý 2 – Tóm tắt nội dung" */
export const partName = (o: Outline, f: number) => `Ý ${f + 1} – ${o.parts[f].title}`;
/** Dàn ý viết gọn trên một dòng: 1. Giới thiệu câu chuyện → 2. … */
export const outlineLine = (o: Outline) => o.parts.map((p, i) => `${i + 1}. ${p.title}`).join(' → ');
/** Bảng tự chấm: mỗi ý một ô */
const checklist = (o: Outline) => o.parts.map((p, i) => `☐ ${i + 1}. ${p.title}: ${p.short}`).join('\n');
/** Đoạn văn tham khảo (mỗi dòng một ý) → gắn tên ý ở đầu dòng */
const labelLines = (o: Outline, text: string) =>
  text
    .split('\n')
    .map((line, i) => (o.parts[i] ? `${i + 1}. ${o.parts[i].title}: ${line}` : line))
    .join('\n');

function mc(id: string, prompt: string, options: string[], answer: number, explanation: string, source: string): MCQuestion {
  // Giữ nguyên thứ tự 5 ý (không xáo) – thứ tự dàn ý chính là điều bé cần nhớ
  return { id, topicId: TOPIC, type: 'mc', prompt, options, answer, explanation, source, points: 0.5 };
}

/** Bài mẫu viết liền thành đoạn văn */
export const sampleText = (s: Sample) => s.sentences.map((x) => x.t).join(' ');

/** Bài mẫu chia theo ý: mỗi dòng "n. Tên ý: các câu của ý đó" */
const sampleByPart = (o: Outline, s: Sample) =>
  o.parts.map((p, i) => `${i + 1}. ${p.title}: ${s.sentences.filter((x) => x.f === i).map((x) => x.t).join(' ')}`).join('\n');

/** Gom các câu liền nhau cùng ý thành từng khúc */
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

/** Đọc truyện → chọn nội dung từng ý → viết; dùng chung cho bài mẫu có `practice` và bài thực hành riêng */
function planQuestions(o: Outline, idPrefix: string, title: string, passage: string, plan: Practice['plan'], sampleAnswer: string, source: string): Question[] {
  const q: Question[] = plan.map((p, k) => ({
    ...mc(`${idPrefix}-p${k + 1}`, `Đọc truyện rồi lập dàn ý.\n${partName(o, p.f)} (${o.parts[p.f].part}): ${p.prompt}`, p.options, p.answer, p.explain, source),
    passage,
  }));
  q.push({
    id: `${idPrefix}-pw`, topicId: TOPIC, type: 'self', points: 2, source, passage,
    prompt: `Em hãy viết đoạn văn ${o.name.toLowerCase()} “${title}” theo dàn ý em vừa lập:\n${outlineLine(o)}.\nViết xong, bấm “Xem đáp án mẫu” để so sánh.`,
    sampleAnswer,
    explanation: `So bài của em theo từng ý:\n${checklist(o)}\nĐủ 5/5 ý → bấm "Đúng / đủ ý".`,
  } as SelfQuestion);
  return q;
}

function buildSampleQuestions(s: Sample): { questions: Question[]; levels: Record<number, string[]> } {
  const o = OUTLINES[s.outline];
  const opts = o.parts.map((p, i) => `${i + 1}. ${p.title}`);
  const q: Question[] = [];
  const levels: Record<number, string[]> = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };

  // Bậc 1 – Nhận diện: câu này thuộc ý nào của dàn ý
  s.sentences.forEach((x, i) => {
    const p = o.parts[x.f];
    const id = `vd-${s.id}-n${i + 1}`;
    q.push(mc(id, `Bài mẫu “${s.title}” – câu ${i + 1}/${s.sentences.length}:\n“${x.t}”\n\nCâu này viết cho ý nào trong dàn ý?`, opts, x.f,
      `${partName(o, x.f)} (${p.part}): ${p.points.join(' ')}\nDàn ý: ${outlineLine(o)}.`, s.source));
    levels[1].push(id);
  });

  // Bậc 1 (tiếp) – Cách viết nào hay hơn: từ chính lỗi trong bài của bé; đổi chỗ đáp án xen kẽ
  (s.fixes ?? []).forEach((x, k) => {
    const id = `vd-${s.id}-s${k + 1}`;
    const options = k % 2 === 0 ? [x.after, x.before] : [x.before, x.after];
    q.push(mc(id, `Bài “${s.title}”: cách viết nào hay hơn, đúng hơn?`, options, k % 2 === 0 ? 0 : 1, `${x.why}\nNên viết: “${x.after}”`, s.source));
    levels[1].push(id);
  });

  // Bậc 2 – Sắp xếp các khúc theo đúng thứ tự bài mẫu (không gợi ý số ý), rồi các câu của phần kể / dẫn chứng
  const ck = chunks(s);
  const items = ck.map((c) => cut(c.text));
  if (new Set(items).size === items.length) {
    const id = `vd-${s.id}-x1`;
    q.push({ id, topicId: TOPIC, type: 'order', prompt: `Sắp xếp các phần của bài mẫu “${s.title}” theo đúng thứ tự dàn ý.`, items,
      explanation: `Thứ tự dàn ý: ${outlineLine(o)}.`, source: s.source, points: 1 } as OrderQuestion);
    levels[2].push(id);
  }
  const bodyF = s.outline === 'cam-xuc' ? 1 : 2;
  const bodyHint = s.outline === 'cam-xuc' ? 'Các sự việc kể theo thứ tự xảy ra trong câu chuyện: trước → sau.' : 'Các câu nối tiếp nhau theo đúng thứ tự trong bài mẫu.';
  const body = s.sentences.filter((x) => x.f === bodyF).map((x) => cut(x.t, 90));
  if (body.length >= 3) {
    const id = `vd-${s.id}-x2`;
    q.push({ id, topicId: TOPIC, type: 'order', prompt: `${partName(o, bodyF)} của bài mẫu “${s.title}”: sắp xếp các câu theo đúng thứ tự.`, items: body.slice(0, 8),
      explanation: bodyHint, source: s.source, points: 1 } as OrderQuestion);
    levels[2].push(id);
  }

  // Bậc 3 – Điền từ ngữ hay (cụm từ then chốt của mẫu câu)
  s.cloze.forEach(([i, phrase, alts], k) => {
    const x = s.sentences[i];
    const id = `vd-${s.id}-c${k + 1}`;
    q.push({ id, topicId: TOPIC, type: 'input', prompt: `${partName(o, x.f)} – Điền từ ngữ còn thiếu (bài mẫu “${s.title}”):\n“${x.t.replace(phrase, '……')}”`,
      answers: [phrase, ...(alts ?? [])], explanation: `Câu đầy đủ: “${x.t}”`, source: s.source, points: 0.5 } as InputQuestion);
    levels[3].push(id);
  });

  // Bậc 4 – Bài thực hành: viết về truyện khác bằng mẫu câu của dàn ý
  if (s.frameTask) {
    const id = `vd-${s.id}-k`;
    const frames = o.parts.map((p, i) => `${i + 1}. ${p.title}: ${p.frames[0]}`).join('\n');
    q.push({ id, topicId: TOPIC, type: 'self', points: 2, source: s.source,
      prompt: `Em hãy viết đoạn văn ${o.name.toLowerCase()} “${s.frameTask.story}”, dùng mẫu câu của từng ý:\n${frames}`,
      sampleAnswer: labelLines(o, s.frameTask.sample),
      explanation: `Tự chấm – mỗi ý một ô:\n${checklist(o)}\nĐủ 5/5 ý → bấm "Đúng / đủ ý".` } as SelfQuestion);
    levels[4].push(id);
  }

  // Bậc 5 – Viết lại bài mẫu theo trí nhớ
  {
    const id = `vd-${s.id}-t`;
    q.push({ id, topicId: TOPIC, type: 'self', points: 2, source: s.source,
      prompt: `Gấp sách lại! Em hãy viết lại đoạn văn mẫu “${s.title}” theo trí nhớ – không cần đúng từng chữ, nhưng phải đủ 5 ý theo thứ tự:\n${outlineLine(o)}.`,
      sampleAnswer: sampleByPart(o, s),
      explanation: `Tự chấm:\n${checklist(o)}\n☐ Nhớ được các cụm từ hay: ${s.cloze.map((c) => `“${c[1]}”`).join(', ')}.\n${s.missing.length ? 'Lưu ý: ' + s.missing.join(' ') : ''}` } as SelfQuestion);
    levels[5].push(id);
  }

  // Bậc 6 – Bài thực hành: đọc truyện → lập dàn ý → viết → so với bài mẫu
  if (s.practice) {
    const pq = planQuestions(o, `vd-${s.id}`, s.title, s.practice.passage, s.practice.plan, sampleByPart(o, s), s.source);
    q.push(...pq);
    levels[6].push(...pq.map((x) => x.id));
  }
  if (s.passage) for (const x of q) x.passage ??= s.passage;
  return { questions: q, levels };
}

const BUILT = [
  ...SAMPLES.map((s) => ({ id: s.id, ...buildSampleQuestions(s) })),
  // Bài thực hành riêng: chỉ có bậc 6, khoá tiến độ `th-<id>`
  ...PRACTICES.map((p) => {
    const questions = planQuestions(OUTLINES[p.outline], `vd-th-${p.id}`, p.title, p.passage, p.plan, labelLines(OUTLINES[p.outline], p.sample), p.source);
    return { id: `th-${p.id}`, questions, levels: { 6: questions.map((x) => x.id) } as Record<number, string[]> };
  }),
];

/** Mã câu của từng bậc, theo bài mẫu (`<id>`) hoặc bài thực hành riêng (`th-<id>`) */
export const LEVEL_IDS: Record<string, Record<number, string[]>> = Object.fromEntries(BUILT.map((b) => [b.id, b.levels]));

/** Tên hiển thị của bài mẫu / bài thực hành theo khoá tiến độ */
export function writingTitle(key: string): string {
  if (key.startsWith('th-')) return PRACTICES.find((p) => `th-${p.id}` === key)?.title ?? key;
  return SAMPLE_MAP[key]?.title ?? key;
}

// ---------- Khởi động dàn ý (ôn nhắc giãn dần) ----------
function warmupQuestions(): Question[] {
  const out: Question[] = [];
  for (const o of Object.values(OUTLINES)) {
    const code = ({ 'cam-xuc': 'cx', 'nhan-vat': 'nv', 'bai-tho': 'bt', 'ta-nguoi': 'tn', 'su-viec': 'sv', 'tan-thanh': 'tt', 'phan-doi': 'pd' } as const)[o.id];
    const shorts = o.parts.map((p) => p.short);
    const names = o.parts.map((p, i) => `${i + 1}. ${p.title}`);
    o.parts.forEach((p, i) => {
      // Nhớ nội dung từng ý theo thứ tự
      out.push(mc(`vd-k-${code}${i + 1}`, `Đoạn văn ${o.name.toLowerCase()}:\nÝ thứ ${i + 1} (${p.part}) viết gì?`, shorts, i,
        `${partName(o, i)}: ${p.points.join(' ')}\nDàn ý: ${outlineLine(o)}.`, SRC));
      // Nhớ mẫu câu thuộc ý nào
      out.push(mc(`vd-k-${code}${i + 6}`, `Đoạn văn ${o.name.toLowerCase()}:\nMẫu câu “${p.frames[0]}” dùng cho ý nào?`, names, i,
        `${partName(o, i)} – ${p.short}.\nMẫu câu: ${p.frames.join(' / ')}`, SRC));
    });
  }
  return out;
}

export const WARMUP_QUESTIONS = warmupQuestions();

/** Mọi câu sinh ra từ phần ôn đoạn văn – được gộp vào ngân hàng Tiếng Việt */
export const WRITING_QUESTIONS: Question[] = [...BUILT.flatMap((b) => b.questions), ...WARMUP_QUESTIONS];
