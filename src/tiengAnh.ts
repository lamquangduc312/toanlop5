/**
 * Môn Tiếng Anh lớp 5 – Học kỳ 1 (Unit 1–9).
 * Nguồn: "Revision for the first semester", TH Đại Kim, năm học 2026–2027 (ảnh trong thư mục Tieng_Anh):
 *  - Phần I Theory: từ vựng + mẫu câu Unit 1–9 → thẻ học thuộc src/ta/deCuong.ts.
 *  - Phần II Exercises: A. Phonetics (5), B. Listening (5 bài – cần file nghe của cô, chưa có),
 *    C. Reading and Writing Ex 1–11 → câu luyện dưới đây (mã nguồn "Đề cương … Ex n").
 *  - Phiếu "Ôn tập thi HKI – Speaking" (Topic 1, 2) → thẻ Speaking + chủ đề 🗣️ Nói.
 * Câu nghe (`audio`) dùng giọng đọc của máy (src/lib/speech.ts), bé bấm 🔊 để nghe.
 * mc ≥ 3 phương án được xáo theo mã câu → giải thích không nhắc A/B/C/D.
 * Đã sửa đề: Ex 1 câu 5 (không phương án nào đúng ngữ pháp), mẫu câu Unit 7 "like read books" → "like reading books".
 * Bỏ: Ex 2 câu 5 (đáp án chưa rõ – đợi cô xác nhận).
 */
import type { Exam, Question, Topic, TopicId } from './types';
import { bank, pas, type Passage } from './tv/bank';
import { TA_DE_CUONG_SOURCE } from './ta/deCuong';

export const TA_EXAM_MIN = 35;

const COLORS = {
  sky: { accent: 'bg-sky-100 text-sky-700', bar: 'bg-sky-500', soft: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-600', btn: 'bg-sky-500 border-sky-700 text-white hover:bg-sky-400' },
  teal: { accent: 'bg-teal-100 text-teal-700', bar: 'bg-teal-500', soft: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-600', btn: 'bg-teal-500 border-teal-700 text-white hover:bg-teal-400' },
  amber: { accent: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500', soft: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', btn: 'bg-amber-400 border-amber-600 text-amber-950 hover:bg-amber-300' },
  rose: { accent: 'bg-rose-100 text-rose-700', bar: 'bg-rose-500', soft: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', btn: 'bg-rose-500 border-rose-700 text-white hover:bg-rose-400' },
  indigo: { accent: 'bg-indigo-100 text-indigo-700', bar: 'bg-indigo-500', soft: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', btn: 'bg-indigo-500 border-indigo-700 text-white hover:bg-indigo-400' },
  emerald: { accent: 'bg-emerald-100 text-emerald-700', bar: 'bg-emerald-500', soft: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-600', btn: 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-400' },
  violet: { accent: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500', soft: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-600', btn: 'bg-violet-500 border-violet-700 text-white hover:bg-violet-400' },
  orange: { accent: 'bg-orange-100 text-orange-700', bar: 'bg-orange-500', soft: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600', btn: 'bg-orange-500 border-orange-700 text-white hover:bg-orange-400' },
  red: { accent: 'bg-red-100 text-red-700', bar: 'bg-red-500', soft: 'bg-red-50', border: 'border-red-200', text: 'text-red-600', btn: 'bg-red-500 border-red-700 text-white hover:bg-red-400' },
};

const topic = (id: TopicId, name: string, emoji: string, description: string, tips: string[], color: keyof typeof COLORS): Topic => ({
  id,
  subject: 'ta',
  name,
  emoji,
  description,
  tips,
  ...COLORS[color],
});

export const TA_TOPICS: Topic[] = [
  topic('ta-tu-vung', 'Từ vựng Unit 1–9', '📚', 'Viết đúng từ theo nghĩa, định nghĩa; quốc tịch; vị trí.', ['Quốc tịch viết HOA: Chinese, Japanese, Australian.', 'Nghề: report → reporter, write → writer.'], 'sky'),
  topic('ta-phat-am', 'Phát âm (Đánh vần)', '🔤', 'Chọn từ có âm đọc khác; quy tắc c, g, t, âm câm, nguyên âm mở/đóng.', ['a_e /eɪ/ ↔ a /æ/ · i_e /aɪ/ ↔ i /ɪ/.', 'c + e/i/y → /s/; wr-, kn-, -mb có âm câm.'], 'red'),
  topic('ta-mau-cau', 'Mẫu câu & ngữ pháp', '💬', 'Chọn đáp án đúng; hỏi – đáp theo Unit.', ['he / she → does, likes, is.', "Whose …? → It's Tom's.", 'yesterday → was / were, V-ed.'], 'teal'),
  topic('ta-dong-tu', 'Chia động từ', '✏️', 'Hiện tại đơn (V-s), like + V-ing, quá khứ (V-ed, bất quy tắc).', ['He / She + V-s: reads, watches, goes.', 'like + V-ing', 'go → went · do → did · be → was / were'], 'amber'),
  topic('ta-trong-am', 'Trọng âm', '🔊', 'Chọn từ có trọng âm khác.', ['Danh từ, tính từ 2 âm: nhấn âm 1 (sandwich, tower).', 'Từ chỉ vị trí, động từ 2 âm: nhấn âm 2 (above, enjoy); trừ under, listen, visit.'], 'rose'),
  topic('ta-sap-xep', 'Sắp xếp câu', '🔀', 'Sắp xếp từ thành câu đúng.', ['Câu hỏi: Từ để hỏi + do / does / did + chủ ngữ + động từ?', 'Chủ ngữ + động từ + … + nơi chốn + thời gian.'], 'indigo'),
  topic('ta-sua-loi', 'Tìm lỗi sai', '🔍', 'Tìm và sửa lỗi sai trong câu.', ['Soi chủ ngữ ↔ động từ: he likes, they are.', 'a + phụ âm · an + a, e, i, o, u'], 'violet'),
  topic('ta-doc-hieu', 'Đọc hiểu', '📖', 'Đọc đoạn văn – chọn đáp án, Đúng/Sai, trả lời câu hỏi.', ['Gạch chân từ khoá trong câu hỏi rồi tìm trong bài.', 'Đúng/Sai: so từng chi tiết (giờ, nơi, món ăn).'], 'emerald'),
  topic('ta-nghe', 'Nghe', '🎧', 'Nghe máy đọc – chọn đáp án, viết từ.', ['Bấm 🔊 nghe nhiều lần, 🐢 để nghe chậm.', 'Đọc câu hỏi TRƯỚC khi nghe.'], 'orange'),
  topic('ta-noi', 'Nói (Speaking)', '🗣️', 'Nghe câu hỏi – chọn hoặc nói câu trả lời.', ['Trả lời đủ câu: It\'s … / I like … / She\'s …', 'Thêm 1 câu (+) cho dài hơn.'], 'red'),
];

export const TA_LEARNING_PATH: { id: string; title: string; emoji: string; description: string; topics: TopicId[]; subject: 'ta' }[] = [
  { id: 'ta-1', subject: 'ta', title: 'Từ vựng, Phát âm & Trọng âm', emoji: '📚', description: 'Từ Unit 1–9, đánh vần, trọng âm.', topics: ['ta-tu-vung', 'ta-phat-am', 'ta-trong-am'] },
  { id: 'ta-2', subject: 'ta', title: 'Ngữ pháp', emoji: '💬', description: 'Mẫu câu, chia động từ, sắp xếp, sửa lỗi.', topics: ['ta-mau-cau', 'ta-dong-tu', 'ta-sap-xep', 'ta-sua-loi'] },
  { id: 'ta-3', subject: 'ta', title: 'Đọc – Nghe – Nói', emoji: '🎧', description: 'Đọc hiểu, nghe, nói.', topics: ['ta-doc-hieu', 'ta-nghe', 'ta-noi'] },
];

// ---------- Bài đọc ----------
export const TA_PASSAGES: Record<string, Passage> = {
  'ta-emily': {
    title: 'Emily and An',
    text:
      "Hello! I'm Emily, and I'm from America. I love trees and basketball. I often play basketball with my friend, An. She's from Canada. She loves gardening, playing sports and playing the violin. In our free time, we usually water the flowers in the garden together. I would like to become a gardener, while An dreams of becoming a musician. We live in a big house near STARS International School in Ha Noi. We are in Grade 5 there.",
    translation:
      'Xin chào! Mình là Emily, mình đến từ nước Mỹ. Mình thích cây cối và bóng rổ. Mình thường chơi bóng rổ với bạn An. Bạn ấy đến từ Canada. Bạn ấy thích làm vườn, chơi thể thao và chơi đàn vi-ô-lông. Lúc rảnh rỗi, chúng mình thường cùng nhau tưới hoa trong vườn. Mình muốn trở thành người làm vườn, còn An mơ ước trở thành nhạc sĩ. Chúng mình sống trong một ngôi nhà lớn gần Trường Quốc tế STARS ở Hà Nội và học lớp 5 ở đó.',
  },
  'ta-amy': {
    title: 'Our school trip',
    text:
      "Hi, I'm Amy. I want to tell you about our school trip last weekend. It was a wonderful day! The weather was sunny and cloudy. Our class visited a farm near our school. We started the trip early and arrived there at nine o'clock. We walked around the farm and looked at the animals. There were sheep, cows, goats and chickens. At noon, we enjoyed our lunch under a big tree. We had sandwiches, chicken and chips. In the afternoon, we helped the farmers water the plants. That was fun! We went back to school at four thirty. It was a wonderful day, and we learned a lot about life on the farm.",
    translation:
      'Chào các bạn, mình là Amy. Mình muốn kể về chuyến đi dã ngoại của lớp cuối tuần trước. Đó là một ngày tuyệt vời! Trời nắng và có mây. Lớp mình đến thăm một trang trại gần trường. Chúng mình khởi hành sớm và đến nơi lúc 9 giờ. Chúng mình đi dạo quanh trang trại và ngắm các con vật: cừu, bò, dê và gà. Buổi trưa, chúng mình ăn trưa dưới một tán cây lớn với bánh mì kẹp, thịt gà và khoai tây chiên. Buổi chiều, chúng mình giúp các bác nông dân tưới cây. Vui lắm! Chúng mình quay về trường lúc 4 giờ 30 chiều và đã học được rất nhiều điều về cuộc sống ở trang trại.',
  },
  'ta-class5a': {
    title: 'My class',
    text:
      "My class is class 5A. My classroom is big and clean. It's very tidy. In the classroom, I see Minh's set square is on his desk, beside his pencil case. Trang's pens are in her pencil case on the desk. Lan's school bag is under her desk. Linh has a new comic book. It's in her school bag. Trung's comic book is beside his book. My comic book is in my school bag. We want to read together after the lesson. I love my friends.",
    translation:
      'Lớp mình là lớp 5A. Phòng học rộng, sạch sẽ và rất gọn gàng. Trong lớp, mình thấy thước ê-ke của Minh ở trên bàn, bên cạnh hộp bút. Bút của Trang ở trong hộp bút trên bàn. Cặp sách của Lan ở dưới gầm bàn. Linh có một quyển truyện tranh mới để trong cặp sách. Quyển truyện tranh của Trung ở bên cạnh quyển sách của bạn ấy. Truyện tranh của mình ở trong cặp. Chúng mình muốn đọc cùng nhau sau giờ học. Mình rất yêu quý các bạn.',
  },
  'ta-linh': {
    title: 'My new friend',
    text:
      "I have a new friend. Her name is Linh. She is (1) ______ 🇨🇳. She is in class 5E at a school in the countryside. She lives in a small (2) ______ 🏠 with her parents and two siblings. Her favorite animal is a (3) ______ 🐬, and her favorite subject is English. She is clever and friendly. At school, she likes helping her classmates. She likes watching cartoons and (4) ______ 🌷🚿. At the weekend, she often listens to music and (5) ______ 📖. She would like to be a (6) ______ 🩺 because she'd like to help sick people. People love her very much.",
    translation:
      'Mình có một người bạn mới tên là Linh. Bạn ấy là người Trung Quốc. Bạn ấy học lớp 5E ở một ngôi trường vùng nông thôn. Bạn ấy sống trong một ngôi nhà nhỏ cùng bố mẹ và hai anh chị em. Con vật yêu thích của bạn ấy là cá heo và môn học yêu thích là Tiếng Anh. Linh thông minh và thân thiện. Ở trường, bạn ấy thích giúp đỡ bạn cùng lớp. Bạn ấy thích xem hoạt hình và tưới hoa. Cuối tuần, bạn ấy thường nghe nhạc và đọc sách. Bạn ấy muốn làm bác sĩ vì muốn giúp đỡ người bệnh. Mọi người đều rất quý bạn ấy.',
  },
};

const V = bank('ta-tu-vung');
const P = bank('ta-phat-am');
const M = bank('ta-mau-cau');
const D = bank('ta-dong-tu');
const S = bank('ta-trong-am');
const O = bank('ta-sap-xep');
const L = bank('ta-sua-loi');
const R = bank('ta-doc-hieu');
const N = bank('ta-nghe');
const K = bank('ta-noi');

const ex = (n: number | string) => `${TA_DE_CUONG_SOURCE} – ${typeof n === 'number' ? `Ex ${n}` : n}`;
const PHON = `${TA_DE_CUONG_SOURCE} – A. Phonetics`;
const PHON_BOOK = 'Sách Đánh Vần Tiếng Anh (Tập 1–5)';
const SPEAK = 'Ôn tập thi HKI – Speaking (5A7)';
const VAR = 'Theo dạng đề cương HK1 Tiếng Anh';
/** Gắn đoạn máy đọc cho câu nghe */
const au = <T extends Question>(audio: string, q: T): T => ({ ...q, audio });
/** Gắn manh mối trong bài đọc (tô sáng sau khi kiểm tra) */
const clue = <T extends Question>(c: string, q: T): T => ({ ...q, clue: c });

const ERR = 'Câu sau có 1 lỗi sai. Gõ từ ĐÚNG để thay cho từ sai:';
const VERB = (s: string) => `Viết dạng đúng của động từ trong ngoặc:\n${s}`;
const DEF = (s: string) => `Viết từ / cụm từ tiếng Anh đúng với nghĩa:\n${s}`;

const QUESTIONS_TA: Question[] = [
  // ===== Từ vựng (Ex 5: Look and read – viết từ theo định nghĩa) =====
  V.input('tav1', DEF('A place where people live. It is usually in a tall building.'), 'flat', 'flat = căn hộ (trong toà nhà cao).', ex(5)),
  V.input('tav2', DEF('To pour water on flowers to help them grow.'), ['water the flowers', 'water flowers'], 'water the flowers = tưới hoa.', ex(5)),
  V.input('tav3', DEF('A person who reports the news.'), 'reporter', 'reporter = phóng viên (r-e-p-o-r-t-e-r).', ex(5)),
  V.input('tav4', DEF('Kind and ready to help people.'), 'helpful', 'helpful = hay giúp đỡ, tốt bụng.', ex(5)),
  V.input('tav5', DEF('The nationality of a person from Australia.'), 'Australian', 'Australian = người Úc (A-u-s-t-r-a-l-i-a-n, viết hoa chữ A).', ex(5)),
  V.input('tav6', DEF('A game with two players, a small ball and a table.'), 'table tennis', 'table tennis = bóng bàn.', ex(5)),
  V.input('tav7', DEF('To do something at no time; not ever.'), 'never', 'never = không bao giờ.', ex(5)),
  V.input('tav8', DEF('To watch a funny animated story on a television or screen.'), ['watch a cartoon', 'watch cartoons'], 'watch a cartoon = xem phim hoạt hình.', ex(5)),
  V.input('tav9', DEF('To make pictures with a pencil, pen or crayons.'), 'draw pictures', 'draw pictures = vẽ tranh.', ex(5)),
  V.input('tav10', DEF('This means you should move to the left side.'), 'turn left', 'turn left = rẽ trái.', ex(5)),
  V.input('tav11', DEF('A person who puts out fires.'), 'firefighter', 'firefighter = lính cứu hoả.', VAR),
  V.input('tav12', DEF('A place where you can watch many kinds of fish.'), 'aquarium', 'aquarium = thuỷ cung (a-q-u-a-r-i-u-m).', VAR),
  V.input('tav13', DEF('A person who writes stories.'), 'writer', 'writer = nhà văn.', VAR),
  V.input('tav14', DEF('A place where people stay in tents.'), 'campsite', 'campsite = địa điểm cắm trại.', VAR),
  V.input('tav15', DEF('The nationality of a person from Japan.'), 'Japanese', 'Japanese = người Nhật Bản.', VAR),
  V.input('tav16', DEF('A person who grows flowers and looks after a garden.'), 'gardener', 'gardener = người làm vườn.', VAR),
  V.input('tav17', DEF('A small tool to make your pencil sharp.'), 'pencil sharpener', 'pencil sharpener = cái gọt bút chì.', VAR),
  V.input('tav18', DEF('A place with rides and games. Children have a lot of fun there.'), ['funfair', 'fun fair'], 'funfair = hội chợ giải trí.', VAR),
  V.input('tav19', DEF('A building where people watch plays and shows.'), ['theatre', 'theater'], 'theatre = nhà hát.', VAR),
  V.input('tav20', DEF('A very tall, thin building.'), 'tower', 'tower = toà tháp.', VAR),
  V.mc('tav21', 'Linh is from China. She is ______.', ['Chinese', 'Chinaese', 'China', 'Chinan'], 0, 'Người Trung Quốc = Chinese (C-h-i-n-e-s-e). Không viết "Chinaese".', ex(3)),
  V.mc('tav22', 'Ali is from Malaysia. He is ______.', ['Malaysian', 'Malaysia', 'Malaysan', 'Malaysese'], 0, 'Người Ma-lai-xi-a = Malaysian.', VAR),
  V.mc('tav23', 'Chọn từ viết đúng: phóng viên', ['reporter', 'reporier', 'repoter', 'reportor'], 0, 'reporter: report + er.', VAR),
  V.mc('tav24', 'Chọn từ viết đúng: người Úc', ['Australian', 'Anstralian', 'Australia', 'Austrailian'], 0, 'Australian: A-u-s-t-r-a-l-i-a-n. "Australia" là nước Úc.', VAR),
  V.mc('tav25', 'Chọn từ viết đúng: thuỷ cung', ['aquarium', 'aquariam', 'aqarium', 'acquarium'], 0, 'aquarium: a-qu-a-r-i-u-m.', VAR),
  V.mc('tav26', 'Chọn từ viết đúng: người Việt Nam', ['Vietnamese', 'Viet Namese', 'Vietnam', 'Vietnamse'], 0, 'Vietnamese viết LIỀN một từ.', SPEAK),
  V.mc('tav27', 'Từ nào KHÁC nhóm?', ['dolphin', 'above', 'under', 'beside'], 0, 'above, under, beside chỉ vị trí; dolphin là con cá heo.', VAR),
  V.mc('tav28', 'Từ nào KHÁC nhóm?', ['building', 'always', 'usually', 'sometimes'], 0, 'always, usually, sometimes chỉ mức độ thường xuyên; building là toà nhà.', VAR),
  V.mc('tav29', 'Từ nào KHÁC nhóm?', ['campsite', 'firefighter', 'reporter', 'gardener'], 0, 'firefighter, reporter, gardener là nghề; campsite là địa điểm cắm trại.', VAR),
  V.mc('tav30', 'Từ nào KHÁC nhóm?', ['sandwich', 'clever', 'friendly', 'helpful'], 0, 'clever, friendly, helpful chỉ tính cách; sandwich là bánh mì kẹp.', VAR),
  V.mc('tav31', 'The rulers are above the set square. "above" nghĩa là:', ['ở phía trên', 'ở phía dưới', 'bên cạnh', 'ở đằng trước'], 0, 'above = ở phía trên; under = ở phía dưới.', ex(6)),
  V.mc('tav32', '"in front of" nghĩa là:', ['ở đằng trước', 'ở phía sau', 'ở phía trên', 'bên cạnh'], 0, 'in front of = ở đằng trước; behind = ở phía sau.', VAR),
  V.mc('tav33', 'Từ trái nghĩa với "upstairs" là:', ['downstairs', 'along', 'past', 'around'], 0, 'upstairs = lên cầu thang · downstairs = xuống cầu thang.', VAR),
  V.mc('tav34', '"solve maths problems" nghĩa là:', ['giải các bài toán', 'làm bài tập dự án', 'chơi trò chơi', 'đọc truyện'], 0, 'solve = giải · maths problems = các bài toán.', VAR),

  // ===== Mẫu câu & ngữ pháp (Ex 1: Circle the correct options) =====
  M.mc('tam1', 'The clock is in front of the map. The map is ______ the clock.', ['behind', 'under', 'beside', 'above'], 0, 'Đồng hồ ở TRƯỚC bản đồ → bản đồ ở SAU (behind) đồng hồ.', ex(1)),
  M.mc('tam2', "______ is she like? – She's helpful and clever.", ['What', 'When', 'Which', 'How'], 0, "Hỏi tính cách: What's she like? → She's + tính từ.", ex(1)),
  M.mc('tam3', 'What ______ he like doing in his free time?', ['does', 'do', 'did', "don't"], 0, 'Chủ ngữ he → dùng does.', ex(1)),
  M.mc('tam4', 'She ______ reading books in her free time.', ['likes', 'love', 'like', 'liked'], 0, 'She + V-s → likes.', ex(1)),
  M.mc('tam5', 'What does your brother usually do at the weekend? – He usually ______.', ['reads books', 'reading books', 'read books', 'to read books'], 0,
    'He + usually + V-s → reads books. (Đã sửa đề: trong đề cương các phương án đều thiếu -s.)', ex(1)),
  M.mc('tam6', '______ would you like to be a doctor?', ['Why', 'What', 'How', 'When'], 0, "Hỏi lí do: Why would you like to be …? → Because I'd like to …", ex(1)),
  M.mc('tam7', 'What did you do yesterday? – I ______ around the campfire.', ['danced', 'dance', 'dancing', 'dances'], 0, 'yesterday (hôm qua) → quá khứ: danced.', ex(1)),
  M.mc('tam8', 'He ______ at the zoo two days ago.', ['was', 'did', 'were', 'does'], 0, 'two days ago → quá khứ; He → was.', ex(1)),
  M.mc('tam9', "This isn't my set square. It's ______.", ["Tom's", 'Tom is', 'Tom', 'Toms'], 0, "Chỉ đồ của ai: tên + 's → Tom's.", ex(1)),
  M.mc('tam10', "What's Tom doing? – He ______ the violin.", ['is playing', 'playing', 'plays', 'played'], 0, "Hỏi đang làm gì (What's … doing?) → is + V-ing.", ex(1)),
  M.mc('tam11', "Whose pencil sharpener ______? – It's Anna's.", ['is this', 'are they', 'this is', 'are these'], 0, 'Một đồ vật → Whose … is this?', ex(1)),
  M.mc('tam12', 'Where ______ the set squares? – They are beside the notebooks.', ['are', 'is', 'be', 'am'], 0, 'set squares (số nhiều) → are.', ex(1)),
  M.mc('tam13', 'My parents ______ at the restaurant yesterday.', ['were', 'was', 'are', 'is'], 0, 'My parents (số nhiều) + yesterday → were.', ex(1)),
  M.mc('tam14', "Tom doesn't like ______ books. He likes ______ projects.", ['reading – doing', 'read – doing', 'read – do', 'reading – do'], 0, 'like + V-ing → reading, doing.', ex(1)),
  M.mc('tam15', "______ crayons are these? – They're Lucy's.", ['Whose', 'What', 'When', 'Who'], 0, "Hỏi đồ của ai → Whose. Trả lời: They're Lucy's.", ex(1)),
  M.mc('tam16', 'Were you at the zoo yesterday? – Yes, I ______.', ['was', 'were', 'am', 'be'], 0, 'Hỏi "Were you…?" nhưng trả lời về MÌNH (I) → Yes, I was. Chỉ "we" mới dùng were.', ex(1)),
  M.mc('tam17', "What nationality ______ she? – She's Japanese.", ['is', 'are', 'does', 'do'], 0, 'What nationality is she?', VAR),
  M.mc('tam18', 'Do you live in this tower? – No, I ______.', ["don't", "doesn't", "isn't", "aren't"], 0, "Do you …? → Yes, I do. / No, I don't.", VAR),
  M.mc('tam19', 'Could you tell me the ______ to the library, please?', ['way', 'road', 'floor', 'room'], 0, 'Hỏi đường: Could you tell me the way to …?', VAR),
  M.mc('tam20', "Why does he like solving maths problems? – Because he thinks it's ______.", ['useful', 'use', 'using', 'uses'], 0, "it's + tính từ → useful (hữu ích).", VAR),
  M.mc('tam21', "I'd like ______ a firefighter.", ['to be', 'be', 'being', 'is'], 0, "I'd like + to + V → I'd like to be …", VAR),
  M.mc('tam22', 'What do you like doing in your free time? – I like ______ the Internet.', ['surfing', 'surf', 'surfs', 'surfed'], 0, 'like + V-ing → surfing.', VAR),
  M.mc('tam23', "Where's the computer room? – It's ______ the third floor.", ['on', 'in', 'at', 'under'], 0, 'on the … floor.', VAR),
  M.mc('tam24', 'What ______ you do yesterday? – We played chess.', ['did', 'do', 'does', 'were'], 0, 'Hỏi việc đã làm (yesterday) → What did you do?', VAR),
  M.mc('tam25', "Whose glue stick is this? – It's ______.", ["Mai's", 'Mai', 'Mais', 'of Mai'], 0, "It's + tên + 's → Mai's.", VAR),
  M.mc('tam26', 'Were you at the funfair yesterday? – No, we ______.', ["weren't", "wasn't", "didn't", "don't"], 0, "Were you …? (các bạn) → Yes, we were. / No, we weren't.", VAR),
  M.mc('tam27', "What's she like? – She's ______.", ['friendly', 'Malaysian', 'a reporter', 'on the second floor'], 0, "What's she like? hỏi TÍNH CÁCH → friendly. (Malaysian trả lời câu hỏi quốc tịch.)", VAR),
  M.match('tam28', 'Read and match (1).', [
    ['What would you like to be in the future?', "I'd like to be an architect."],
    ['What do you usually do at the weekend?', 'I usually play football with my dad.'],
    ['What does your father do?', "He's a doctor in a big hospital."],
    ['Where is Jack from?', "He's from America."],
  ], 'Nghề tương lai → I\'d like to be … · Cuối tuần → I usually … · Bố làm nghề gì → He\'s a … · Đến từ đâu → He\'s from …', ex(7), 1),
  M.match('tam29', 'Read and match (2).', [
    ['What school activity do you like?', 'I like playing chess with my friends.'],
    ['Why does she like doing projects?', "Because she thinks it's interesting."],
    ["What's his address?", "It's 123 Quang Trung Street."],
    ['Why would he like to be a reporter?', 'Because he likes reporting the news.'],
  ], 'Why …? → Because … · address → It\'s + số nhà + Street.', ex(7), 1),

  // ===== Chia động từ (Ex 9) =====
  D.input('tad1', VERB('My cousin likes ______ (water) the flowers every afternoon.'), 'watering', 'like + V-ing → watering.', ex(9)),
  D.input('tad2', VERB('Minh and Hoang ______ (be) at the sports center yesterday.'), 'were', 'Minh and Hoang (2 người) + yesterday → were.', ex(9)),
  D.input('tad3', VERB('He ______ (plant) trees with his father two months ago.'), 'planted', 'ago → quá khứ: plant → planted.', ex(9)),
  D.input('tad4', VERB('Kathy ______ (listen) to music last night.'), 'listened', 'last night → quá khứ: listened.', ex(9)),
  D.input('tad5', VERB('My brother ______ (do) housework yesterday.'), 'did', 'do → did (bất quy tắc).', ex(9)),
  D.input('tad6', VERB('My brother ______ (go) to the aquarium last Monday.'), 'went', 'go → went (bất quy tắc).', ex(9)),
  D.input('tad7', VERB('He ______ (not find) his glasses yesterday.'), ["didn't find", 'did not find'], "Phủ định quá khứ: didn't + V (giữ nguyên) → didn't find.", ex(9)),
  D.input('tad8', VERB('______ you ______ (see) Nick yesterday?\n(Gõ 2 từ, cách nhau bằng dấu phẩy, ví dụ: was, playing)'), ['Did, see', 'Did,see'],
    'Câu hỏi quá khứ: Did + chủ ngữ + V (giữ nguyên) → Did you see Nick yesterday?', ex(9)),
  D.input('tad9', VERB('My teacher usually ______ (write) the answers on the blackboard.'), 'writes', 'My teacher (một người) + usually → writes.', ex(9)),
  D.input('tad10', VERB('Last Sunday, they ______ (play) a lot of games at the funfair.'), 'played', 'Last Sunday → played.', ex(9)),
  D.input('tad11', VERB('She usually ______ (read) books at the weekend.'), 'reads', 'She + usually + V-s → reads (không viết "reading").', SPEAK),
  D.input('tad12', VERB('He ______ (watch) TV every evening.'), 'watches', 'Động từ tận cùng -ch, -sh, -s, -x, -o → thêm -es: watches.', VAR),
  D.input('tad13', VERB('I like ______ (swim).'), 'swimming', 'like + V-ing; swim → swimming (gấp đôi m).', VAR),
  D.input('tad14', VERB('We ______ (dance) around the campfire last night.'), 'danced', 'dance đã có e → thêm d: danced.', VAR),
  D.input('tad15', VERB('Tom ______ (go) fishing every day.'), 'goes', 'Tom + every day → goes.', VAR),
  D.input('tad16', VERB('She ______ (study) English every day.'), 'studies', 'study: phụ âm + y → đổi y thành i + es: studies.', VAR),
  D.input('tad17', VERB('They ______ (fly) kites yesterday.'), 'flew', 'fly → flew (bất quy tắc).', VAR),
  D.input('tad18', VERB('My mother ______ (be) at the supermarket yesterday.'), 'was', 'My mother (một người) + yesterday → was.', VAR),
  D.input('tad19', VERB('What ______ (do) your sister like doing?'), 'does', 'your sister → does.', VAR),
  D.input('tad20', VERB("I'd like ______ (be) a writer."), 'to be', "I'd like to + V → to be.", VAR),

  // ===== Trọng âm (A. Phonetics) =====
  S.mc('tat1', 'Chọn từ có trọng âm khác:', ['calendar', 'tomorrow', 'September'], 0, "calendar /ˈkæl-/ nhấn âm 1; tomorrow /təˈmɒr-/, September /sepˈtem-/ nhấn âm 2.", PHON),
  S.mc('tat2', 'Chọn từ có trọng âm khác:', ['tower', 'giraffe', 'address'], 0, "tower /ˈtaʊə/ nhấn âm 1; giraffe /dʒəˈrɑːf/, address /əˈdres/ nhấn âm 2.", PHON),
  S.mc('tat3', 'Chọn từ có trọng âm khác:', ['cartoon', 'sandwich', 'village'], 0, "cartoon /kɑːˈtuːn/ nhấn âm 2; sandwich /ˈsæn-/, village /ˈvɪl-/ nhấn âm 1.", PHON),
  S.mc('tat4', 'Chọn từ có trọng âm khác:', ['friendly', 'above', 'upstairs'], 0, "friendly /ˈfrend-/ nhấn âm 1; above /əˈbʌv/, upstairs /ˌʌpˈsteəz/ nhấn âm 2.", PHON),
  S.mc('tat5', 'Chọn từ có trọng âm khác:', ['drawing', 'enjoy', 'because'], 0, "drawing /ˈdrɔː-/ nhấn âm 1; enjoy /ɪnˈdʒɔɪ/, because /bɪˈkɒz/ nhấn âm 2.", PHON),
  S.mc('tat6', 'Chọn từ có trọng âm khác:', ['beside', 'pencil', 'helpful'], 0, "beside /bɪˈsaɪd/ nhấn âm 2; pencil, helpful nhấn âm 1.", VAR),
  S.mc('tat7', 'Chọn từ có trọng âm khác:', ['along', 'always', 'often'], 0, "along /əˈlɒŋ/ nhấn âm 2; always, often nhấn âm 1.", VAR),
  S.mc('tat8', 'Chọn từ có trọng âm khác:', ['under', 'above', 'behind'], 0, "under /ˈʌndə/ nhấn âm 1; above, behind nhấn âm 2.", VAR),
  S.mc('tat9', 'Chọn từ có trọng âm khác:', ['Chinese', 'campsite', 'clever'], 0, "Chinese /ˌtʃaɪˈniːz/ nhấn âm 2; campsite, clever nhấn âm 1.", VAR),
  S.mc('tat10', 'Chọn từ có trọng âm khác:', ['report', 'active', 'writer'], 0, "report /rɪˈpɔːt/ nhấn âm 2; active, writer nhấn âm 1.", VAR),
  S.mc('tat11', 'Chọn từ có trọng âm khác:', ['again', 'flower', 'tower'], 0, "again /əˈɡen/ nhấn âm 2; flower, tower nhấn âm 1.", VAR),
  S.mc('tat12', 'Chọn từ có trọng âm khác:', ['today', 'table', 'dolphin'], 0, "today /təˈdeɪ/ nhấn âm 2; table, dolphin nhấn âm 1.", VAR),
  S.mc('tat13', 'Chọn từ có trọng âm khác:', ['helpful', 'enjoy', 'because'], 0, "helpful nhấn âm 1; enjoy, because nhấn âm 2.", VAR),
  S.mc('tat14', 'Chọn từ có trọng âm khác:', ['around', 'funfair', 'theatre'], 0, "around /əˈraʊnd/ nhấn âm 2; funfair, theatre nhấn âm 1.", VAR),

  // ===== Sắp xếp câu (Ex 10) =====
  O.order('tas1', 'Sắp xếp thành câu đúng.', ['What', 'is', 'his', 'favorite', 'animal?'], 'What is his favorite animal?', ex(10)),
  O.order('tas2', 'Sắp xếp thành câu đúng.', ['What do', 'you', 'do', 'in', 'your', 'free time?'], 'What do you do in your free time?', ex(10)),
  O.order('tas3', 'Sắp xếp thành câu đúng.', ['My', 'father', "doesn't", 'like', 'playing', 'football', 'in', 'his', 'free time.'], "My father doesn't like playing football in his free time.", ex(10)),
  O.order('tas4', 'Sắp xếp thành câu đúng.', ['What', 'does', 'your', 'father', 'usually', 'do', 'at', 'the', 'weekend?'], 'What does your father usually do at the weekend?', ex(10)),
  O.order('tas5', 'Sắp xếp thành câu đúng.', ['My grandparents', 'live', 'in', 'a', 'big', 'and', 'beautiful', 'house', 'in the village.'], 'My grandparents live in a big and beautiful house in the village.', ex(10)),
  O.order('tas6', 'Sắp xếp thành câu đúng.', ['She', 'is', 'reading', 'her', 'favourite', 'book', 'in', 'the', 'library.'], 'She is reading her favourite book in the library.', ex(10)),
  O.order('tas7', 'Sắp xếp thành câu đúng.', ['Our class', 'went', 'on', 'a', 'day', 'trip', 'to a', 'farm', 'last weekend.'], 'Our class went on a day trip to a farm last weekend.', ex(10)),
  O.order('tas8', 'Sắp xếp thành câu đúng.', ['At the', 'campsite,', 'we', 'sang', 'and danced', 'happily around', 'the', 'campfire.'], 'At the campsite, we sang and danced happily around the campfire.', ex(10)),
  O.order('tas9', 'Sắp xếp thành câu đúng.', ["Linh's", 'pencils', 'are', 'on', 'the desk,', 'in front', 'of her', 'school bag.'], "Linh's pencils are on the desk, in front of her school bag.", ex(10)),
  O.order('tas10', 'Sắp xếp thành câu đúng.', ['My brother', "doesn't", 'like', 'reading', 'books because', 'he thinks', 'it', "isn't", 'interesting.'], "My brother doesn't like reading books because he thinks it isn't interesting.", ex(10)),
  O.order('tas11', 'Sắp xếp thành câu đúng.', ['Go', 'past', 'the', 'computer room,', 'and the', 'library', 'is', 'on', 'the right.'], 'Go past the computer room, and the library is on the right.', ex(10)),
  O.order('tas12', 'Sắp xếp thành câu đúng.', ['Did', 'you', 'play', 'chess', 'last', 'Sunday?'], 'Did you play chess last Sunday?', ex(10)),
  O.order('tas13', 'Sắp xếp thành câu đúng.', ['Were', 'they', 'at', 'the bakery', 'yesterday', 'morning?'], 'Were they at the bakery yesterday morning?', ex(10)),
  O.order('tas14', 'Sắp xếp thành câu đúng.', ['I', 'went', 'to', 'the', 'cinema', 'with', 'my', 'friends', 'last night.'], 'I went to the cinema with my friends last night.', ex(10)),
  O.order('tas15', 'Sắp xếp thành câu đúng.', ['What', 'school', 'activity', 'does', 'she', 'like?'], 'What school activity does she like?', ex(10)),

  // ===== Tìm lỗi sai (Ex 11) =====
  L.input('tal1', `${ERR}\nPlaying games are his favorite activity.`, 'is', 'are → is. "Playing games" là MỘT hoạt động → is.', ex(11)),
  L.input('tal2', `${ERR}\nI like swimming and read stories.`, 'reading', 'read → reading. like + V-ing: swimming and reading.', ex(11)),
  L.input('tal3', `${ERR}\nWhen does she like reading books? – Because she thinks it's fun.`, 'Why', 'When → Why. Trả lời "Because…" → hỏi Why.', ex(11)),
  L.input('tal4', `${ERR}\nWhere is the pens? – They are on the table.`, 'are', 'is → are. the pens (số nhiều) → are.', ex(11)),
  L.input('tal5', `${ERR}\nWho ruler is this? – It's Lan's.`, 'Whose', "Who → Whose. Hỏi đồ của ai → Whose.", ex(11)),
  L.input('tal6', `${ERR}\nHe like doing project because he thinks it's good for group work.`, 'likes', 'like → likes (He + V-s). Viết đủ: He likes doing projects …', ex(11)),
  L.input('tal7', `${ERR}\nTom go fishing every day.`, 'goes', 'go → goes (Tom + V-s/es).', ex(11)),
  L.input('tal8', `${ERR}\nMy house is small but they're pretty.`, ["it's", 'it is'], "they're → it's. My house (một ngôi nhà) → it.", ex(11)),
  L.input('tal9', `${ERR}\nCould you tells me the way to the computer room, please?`, 'tell', 'tells → tell. Could you + V (giữ nguyên).', ex(11)),
  L.input('tal10', `${ERR}\nDid you went to Hoi An ancient town last August?`, 'go', 'went → go. Did + V (giữ nguyên).', ex(11)),
  L.input('tal11', `${ERR}\nMy sister would like to be a artist.`, 'an', 'a → an. "artist" bắt đầu bằng nguyên âm a → an artist.', ex(11)),
  L.input('tal12', `${ERR}\nI often watch TV at my free time.`, 'in', 'at → in. in my free time.', ex(11)),
  L.input('tal13', `${ERR}\nShe usually reading books at the weekend.`, 'reads', 'reading → reads. She + usually + V-s.', SPEAK),
  L.input('tal14', `${ERR}\nWhat nationality are she?`, 'is', 'are → is. she → is.', VAR),
  L.input('tal15', `${ERR}\nWe was at the funfair yesterday.`, 'were', 'was → were. We → were.', VAR),
  L.input('tal16', `${ERR}\nWhy does he like solve maths problems?`, 'solving', 'solve → solving. like + V-ing.', VAR),
  L.input('tal17', `${ERR}\nI'd like to be a engineer.`, 'an', 'a → an. engineer bắt đầu bằng nguyên âm e.', VAR),
  L.input('tal18', `${ERR}\nWhose crayons is these? – They're Lucy's.`, 'are', 'is → are. these crayons (số nhiều) → are.', VAR),

  // ===== Đọc hiểu =====
  pas('ta-emily', clue("I'm Emily, and I'm from America.", R.mc('tah1', 'Where is Emily from?', ['America', 'Australia', 'Viet Nam'], 0, '"I\'m Emily, and I\'m from America."', ex(2)))),
  pas('ta-emily', clue('I love trees and basketball.', R.mc('tah2', 'What does Emily like?', ['Trees and basketball', 'Trees and violin', 'Violin and basketball'], 0, '"I love trees and basketball." (violin là sở thích của An.)', ex(2)))),
  pas('ta-emily', clue("She's from Canada.", R.mc('tah3', "What's An's nationality?", ['Canadian', 'American', 'Vietnamese'], 0, '"She\'s from Canada." → người Canada = Canadian. (American là của Emily.)', ex(2)))),
  pas('ta-emily', clue('we usually water the flowers in the garden together.', R.mc('tah4', 'What do they both like doing?', ['Playing basketball and gardening', 'Going for a walk and cycling', 'Playing the violin and the piano'], 0,
    'Hai bạn cùng chơi bóng rổ ("I often play basketball with my friend, An") và cùng tưới hoa ("we usually water the flowers in the garden together").', ex(2)))),
  pas('ta-emily', clue('I would like to become a gardener', R.mc('tah5', 'What would Emily like to be in the future?', ['A gardener', 'A school teacher', 'A musician'], 0, '"I would like to become a gardener" – còn An muốn làm musician.', ex(2)))),
  pas('ta-amy', clue('Our class visited a farm near our school.', R.tf('tah6', "Amy's class visited a farm last weekend.", true, '"Our class visited a farm near our school."', ex(4), 0.5))),
  pas('ta-amy', clue("arrived there at nine o'clock.", R.tf('tah7', "They arrived at the farm at eight o'clock.", false, "SAI: \"arrived there at nine o'clock\".", ex(4), 0.5))),
  pas('ta-amy', clue('There were sheep, cows, goats and chickens.', R.tf('tah8', 'They saw sheep, cows, goats and chickens.', true, '"There were sheep, cows, goats and chickens."', ex(4), 0.5))),
  pas('ta-amy', clue('we enjoyed our lunch under a big tree.', R.tf('tah9', 'They had lunch inside a restaurant.', false, 'SAI: "we enjoyed our lunch under a big tree".', ex(4), 0.5))),
  pas('ta-amy', clue('In the afternoon, we helped the farmers water the plants.', R.tf('tah10', 'In the afternoon, they helped the farmers water the plants.', true, '"In the afternoon, we helped the farmers water the plants."', ex(4), 0.5))),
  pas('ta-amy', clue('The weather was sunny and cloudy.', R.tf('tah11', 'The weather was rainy.', false, 'SAI: "The weather was sunny and cloudy."', VAR, 0.5))),
  pas('ta-amy', clue('We went back to school at four thirty.', R.mc('tah12', 'What time did they go back to school?', ['At four thirty', "At nine o'clock", 'At noon'], 0, '"We went back to school at four thirty."', VAR))),
  pas('ta-class5a', clue("Minh's set square is on his desk", R.input('tah13', 'Whose set square is on the desk?', ["Minh's", "It's Minh's", "Minh's set square is on the desk", "It's Minh's set square"], "\"Minh's set square is on his desk\" → It's Minh's.", ex(8)))),
  pas('ta-class5a', clue("Lan's school bag is under her desk.", R.input('tah14', 'Whose school bag is under the desk?', ["Lan's", "It's Lan's", "Lan's school bag is under the desk", "It's Lan's school bag"], "\"Lan's school bag is under her desk\" → It's Lan's.", ex(8)))),
  pas('ta-class5a', clue("Trung's comic book is beside his book.", R.input('tah15', "Where is Trung's comic book?", ["It's beside his book", 'beside his book', "Trung's comic book is beside his book", 'It is beside his book'], "\"Trung's comic book is beside his book.\"", ex(8)))),
  pas('ta-class5a', clue("Linh has a new comic book. It's in her school bag.", R.input('tah16', "Where is Linh's comic book?", ["It's in her school bag", 'in her school bag', "Linh's comic book is in her school bag", 'It is in her school bag'], '"Linh has a new comic book. It\'s in her school bag."', ex(8)))),
  pas('ta-class5a', clue("Trang's pens are in her pencil case on the desk.", R.mc('tah17', "Where are Trang's pens?", ['In her pencil case on the desk', 'Under her desk', 'In her school bag'], 0, "\"Trang's pens are in her pencil case on the desk.\"", VAR))),
  pas('ta-linh', R.input('tah18', 'Điền chỗ (1) – lá cờ 🇨🇳 Trung Quốc:', 'Chinese', 'She is Chinese (người Trung Quốc). Viết C-h-i-n-e-s-e.', ex(3))),
  pas('ta-linh', R.input('tah19', 'Điền chỗ (2) – hình 🏠:', 'house', 'She lives in a small house.', ex(3))),
  pas('ta-linh', R.input('tah20', 'Điền chỗ (3) – hình 🐬:', 'dolphin', 'Her favorite animal is a dolphin.', ex(3))),
  pas('ta-linh', R.input('tah21', 'Điền chỗ (4) – hình bạn tưới hoa 🌷🚿:', ['watering the flowers', 'water the flowers'], 'She likes watching cartoons and watering the flowers (likes + V-ing, nên viết watering).', ex(3))),
  pas('ta-linh', R.input('tah22', 'Điền chỗ (5) – hình bạn đọc sách 📖:', ['reads books', 'reading books'], 'she often listens to music and reads books (listens … and reads – cùng thêm -s).', ex(3))),
  pas('ta-linh', R.input('tah23', 'Điền chỗ (6) – hình bác sĩ 🩺:', 'doctor', "She would like to be a doctor because she'd like to help sick people.", ex(3))),

  // ===== Nghe (giọng đọc của máy) =====
  au('aquarium', N.mc('tag1', '🎧 Nghe và chọn từ em nghe được.', ['aquarium', 'theatre', 'funfair', 'campsite'], 0, 'Máy đọc: aquarium (thuỷ cung).', VAR)),
  au('pencil sharpener', N.mc('tag2', '🎧 Nghe và chọn từ em nghe được.', ['pencil sharpener', 'glue stick', 'set square', 'crayon'], 0, 'Máy đọc: pencil sharpener (cái gọt bút chì).', VAR)),
  au('firefighter', N.mc('tag3', '🎧 Nghe và chọn từ em nghe được.', ['firefighter', 'gardener', 'writer', 'reporter'], 0, 'Máy đọc: firefighter (lính cứu hoả).', VAR)),
  au('sometimes', N.mc('tag4', '🎧 Nghe và chọn từ em nghe được.', ['sometimes', 'always', 'usually', 'often'], 0, 'Máy đọc: sometimes (thỉnh thoảng).', VAR)),
  au('Malaysian', N.mc('tag5', '🎧 Nghe và chọn từ em nghe được.', ['Malaysian', 'Japanese', 'Australian', 'American'], 0, 'Máy đọc: Malaysian (người Ma-lai-xi-a).', VAR)),
  au('in front of', N.mc('tag6', '🎧 Nghe và chọn từ em nghe được.', ['in front of', 'beside', 'above', 'under'], 0, 'Máy đọc: in front of (ở đằng trước).', VAR)),
  au('dolphin', N.input('tag7', '🎧 Nghe và viết từ em nghe được.', 'dolphin', 'Máy đọc: dolphin (cá heo).', VAR)),
  au('helpful', N.input('tag8', '🎧 Nghe và viết từ em nghe được.', 'helpful', 'Máy đọc: helpful (tốt bụng).', VAR)),
  au('countryside', N.input('tag9', '🎧 Nghe và viết từ em nghe được.', 'countryside', 'Máy đọc: countryside (nông thôn).', VAR)),
  au('interesting', N.input('tag10', '🎧 Nghe và viết từ em nghe được.', 'interesting', 'Máy đọc: interesting (thú vị).', VAR)),
  au('theatre', N.input('tag11', '🎧 Nghe và viết từ em nghe được.', ['theatre', 'theater'], 'Máy đọc: theatre (nhà hát).', VAR)),
  au('reporter', N.input('tag12', '🎧 Nghe và viết từ em nghe được.', 'reporter', 'Máy đọc: reporter (phóng viên).', VAR)),
  au("Hi, I'm Nam. I live in the town. My school is big. There are twenty classrooms. I'm in class 5A2.",
    N.mc('tag13', '🎧 Nghe rồi trả lời: Where does Nam live?', ['In the town', 'In the city', 'In the mountains'], 0,
      "Máy đọc: \"Hi, I'm Nam. I live in the town. My school is big. There are twenty classrooms. I'm in class 5A2.\"", 'Theo dạng đề cương – B. Listening Task 1')),
  au("Hi, I'm Nam. I live in the town. My school is big. There are twenty classrooms. I'm in class 5A2.",
    N.mc('tag14', '🎧 Nghe rồi trả lời: How many classrooms are there at his school?', ['20', '3', '52'], 0,
      'Máy đọc: "… There are twenty classrooms …" → twenty = 20.', 'Theo dạng đề cương – B. Listening Task 1')),
  au("Hi, I'm Nam. I live in the town. My school is big. There are twenty classrooms. I'm in class 5A2.",
    N.mc('tag15', '🎧 Nghe rồi trả lời: What class is he in?', ['5A2', '5A1', '5A3'], 0, 'Máy đọc: "… I\'m in class 5A2."', 'Theo dạng đề cương – B. Listening Task 1')),
  au('The computer room is on the third floor of the A1 building.',
    N.mc('tag16', '🎧 Nghe rồi trả lời: Where is the computer room?', ['On the third floor of the A1 building', 'On the first floor of the A1 building', 'Next to the A1 building'], 0,
      'Máy đọc: "The computer room is on the third floor of the A1 building."', 'Theo dạng đề cương – B. Listening Task 1')),
  au('Last Sunday, class 5A was at the campsite. In the morning, Nam and Ben played chess. In the afternoon, the children planted trees and flowers.',
    N.tf('tag17', '🎧 Nghe rồi chọn: Class 5A was at a campsite last Sunday.', true,
      'Máy đọc: "Last Sunday, class 5A was at the campsite. In the morning, Nam and Ben played chess. In the afternoon, the children planted trees and flowers."', 'Theo dạng đề cương – B. Listening Ex 3', 0.5)),
  au('Last Sunday, class 5A was at the campsite. In the morning, Nam and Ben played chess. In the afternoon, the children planted trees and flowers.',
    N.tf('tag18', '🎧 Nghe rồi chọn: Nam and Ben flew kites in the morning.', false, 'SAI: buổi sáng Nam và Ben "played chess" (chơi cờ).', 'Theo dạng đề cương – B. Listening Ex 3', 0.5)),
  au("My name is Ann Moon. I'm ten years old. I live in Hai Phong.",
    N.input('tag19', '🎧 Nghe rồi trả lời (viết số): How old is Ann?', ['10', 'ten'], 'Máy đọc: "My name is Ann Moon. I\'m ten years old. I live in Hai Phong." → 10 tuổi.', 'Theo dạng đề cương – B. Listening Ex 5')),

  // ===== Nói (Speaking) – nghe câu hỏi, chọn câu trả lời đúng =====
  au("What's your favourite sport?", K.mc('tak1', "🎧 What's your favourite sport?", ["It's swimming.", "I'm in class 5A7.", "It's Vietnamese.", "She's friendly."], 0, "Hỏi môn thể thao yêu thích → It's swimming.", SPEAK)),
  au('What would you like to be in the future?', K.mc('tak2', '🎧 What would you like to be in the future?', ["I'd like to be a reporter.", 'I like playing chess.', "Because I'd like to report the news.", "It's swimming."], 0, "Nghề tương lai → I'd like to be a reporter.", SPEAK)),
  au('Why would you like to be a reporter?', K.mc('tak3', '🎧 Why would you like to be a reporter?', ["Because I'd like to report the news.", "I'd like to be a reporter.", 'I live in the city.', 'She usually reads books.'], 0, 'Why …? → Because …', SPEAK)),
  au('What nationality is she?', K.mc('tak4', '🎧 What nationality is she?', ["She's Vietnamese.", "She's in class 5G.", "Her name's Thao.", 'She likes reading books.'], 0, 'Quốc tịch → She\'s Vietnamese.', SPEAK)),
  au('What does she do at the weekend?', K.mc('tak5', '🎧 What does she do at the weekend?', ['She usually reads books.', 'She usually reading books.', 'She usually read books.', "She's Vietnamese."], 0, 'She + usually + V-s → reads.', SPEAK)),
  au('Which class is she in?', K.mc('tak6', '🎧 Which class is she in?', ["She's in class 5G.", "She's Vietnamese.", "Her name's Thao.", "It's English."], 0, 'Học lớp nào → She\'s in class 5G.', SPEAK)),
  au('Where do you live?', K.mc('tak7', '🎧 Where do you live?', ['I live in the city.', "It's CT12A Kim Van Kim Lu, Dinh Cong Ward, Ha Noi.", "I'm in class 5A7.", 'I like playing chess.'], 0, 'Sống ở đâu → I live in the city / the village / the countryside.', SPEAK)),
  au('What do you like doing in your free time?', K.mc('tak8', '🎧 What do you like doing in your free time?', ['I like playing chess.', 'I like play chess.', "It's chess.", "I'd like to be a reporter."], 0, 'like + V-ing → I like playing chess.', SPEAK)),
  au("What's your address?", K.mc('tak9', "🎧 What's your address?", ["It's CT12A Kim Van Kim Lu, Dinh Cong Ward, Ha Noi.", 'I live in the city.', "It's Vietnamese.", "I'm Vietnamese."], 0, "Địa chỉ → It's + toà nhà + khu + phường (Ward) + thành phố.", SPEAK)),
  au("What's your favourite school subject?", K.mc('tak10', "🎧 What's your favourite school subject?", ["It's Vietnamese.", "It's swimming.", "I'm Vietnamese.", 'I live in the city.'], 0, 'Môn học yêu thích → It\'s Vietnamese / Maths / English …', SPEAK)),
  K.self('tak11', '🗣️ Talk about yourself: nói 6 câu về em (nơi ở, địa chỉ, môn học, thể thao, sở thích, nghề mơ ước).',
    "I live in the city.\nMy address is CT12A Kim Van Kim Lu, Dinh Cong Ward, Ha Noi.\nMy favourite school subject is Vietnamese.\nMy favourite sport is swimming.\nI like playing chess in my free time.\nI'd like to be a reporter because I'd like to report the news.",
    'Nói thành câu đầy đủ, rõ ràng. Có thể thay bằng thông tin của em.', SPEAK),
  K.self('tak12', '🗣️ Talk about your friend: nói 5 câu về bạn của em.',
    "Her name's Thao.\nShe's in class 5G.\nShe's Vietnamese.\nShe likes reading books in her free time.\nShe usually reads books at the weekend.",
    'Nói về bạn: She\'s / She likes + V-ing / She usually + V-s.', SPEAK),

  // ===== Phát âm – Đánh vần (Sách Đánh Vần Tiếng Anh Tập 1–5) =====
  P.mc('tap1', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['g[a]me', 'fl[a]t', 's[a]ndwich', 'c[a]mpsite'], 0,
    'game có e câm cuối (a_e) nên [a] đọc /eɪ/; flat, sandwich, campsite là âm đóng nên [a] đọc /æ/.', PHON_BOOK),
  P.mc('tap2', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['wr[i]te', 'p[i]nk', 'f[i]sh', 'v[i]sit'], 0,
    'write có e câm cuối (i_e) nên [i] đọc /aɪ/; pink, fish, visit là âm đóng nên [i] đọc /ɪ/.', PHON_BOOK),
  P.mc('tap3', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['[u]seful', 'f[u]n', 's[u]nny', 'st[u]dy'], 0,
    'useful theo mẫu u_e đọc /juː/; fun, sunny, study là âm đóng nên [u] đọc /ʌ/.', PHON_BOOK),
  P.mc('tap4', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['g[ar]dener', 'th[ir]d', 's[ur]f', 'b[ir]d'], 0,
    'gardener có [ar] đọc /ɑː/; third, surf, bird (nhóm er/ir/ur) đều đọc /ɜː/.', PHON_BOOK),
  P.mc('tap5', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['[c]ity', '[c]lass', '[c]rayon', '[c]lever'], 0,
    'city: [c] đứng trước i nên đọc /s/; class, crayon, clever: [c] đứng trước l/r nên đọc /k/.', PHON_BOOK),
  P.mc('tap6', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['pen[c]il', 'musi[c]ian', 'de[c]ide', 'bi[c]ycle'], 1,
    'musician: [c] đứng trước ia nên đọc /ʃ/; pencil, decide, bicycle: [c] đứng trước i/e nên đọc /s/.', PHON_BOOK),
  P.mc('tap7', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['[g]ardener', '[g]iraffe', '[g]ym', 'villa[g]e'], 0,
    'gardener: [g] đứng trước a nên đọc /ɡ/; giraffe, gym, village: [g] đứng trước i/y/e nên đọc /dʒ/.', PHON_BOOK),
  P.mc('tap8', 'Chọn từ có chữ cái trong [ ] bị CÂM (không đọc):', ['[w]riter', '[w]ater', '[w]atch', '[w]indow'], 0,
    'Cụm wr- ở đầu từ (writer): chữ [w] bị câm, chỉ đọc từ âm /r/.', PHON_BOOK),
  P.mc('tap9', 'Chọn từ có chữ cái trong [ ] bị CÂM (không đọc):', ['[k]now', '[k]ind', '[k]ite', '[k]eep'], 0,
    'Cụm kn- ở đầu từ (know): chữ [k] bị câm, chỉ đọc từ âm /n/.', PHON_BOOK),
  P.mc('tap10', 'Chọn từ có chữ cái trong [ ] bị CÂM (không đọc):', ['clim[b]', 'clu[b]', 'ro[b]ot', 'ca[b]'], 0,
    'Cụm -mb ở cuối từ (climb): chữ [b] bị câm.', PHON_BOOK),
  P.mc('tap11', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['[th]eatre', '[th]ird', '[th]ink', 'bro[th]er'], 3,
    'brother đọc âm /ð/ (rung cổ); theatre, third, think đọc âm /θ/ (thổi hơi nhẹ).', PHON_BOOK),
  P.mc('tap12', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['[sh]arpener', '[s]andwich', '[s]olve', '[s]urf'], 0,
    'sharpener có [sh] đọc /ʃ/ (chu môi); sandwich, solve, surf đọc /s/.', PHON_BOOK),
  P.mc('tap13', 'Chọn từ có đuôi [s/es] đọc KHÁC:', ['watch[es]', 'lik[es]', 'writ[es]', 'think[s]'], 0,
    'watches tận cùng -ch nên -es đọc /ɪz/; likes, writes, thinks tận cùng k/t đọc /s/.', PHON_BOOK),
  P.mc('tap14', 'Chọn từ có đuôi [s] đọc KHÁC:', ['read[s]', 'go[es]', 'play[s]', 'like[s]'], 3,
    'likes tận cùng k nên s đọc /s/; reads, goes, plays đọc /z/.', PHON_BOOK),
  P.mc('tap15', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['teach[er]', 'doct[or]', 'pil[o]t', 'st[or]y'], 3,
    'story có [or] được nhấn trọng âm nên đọc /ɔː/; teacher, doctor, pilot ở âm không nhấn đều hạ thành /ə/.', PHON_BOOK),
  P.mc('tap16', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['r[ea]d', 't[ea]ch', 'cl[ea]n', 'br[ea]d'], 3,
    'bread là ngoại lệ đọc /e/; read, teach, clean có cặp [ea] đọc /iː/.', PHON_BOOK),
  P.mc('tap17', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['p[ai]nt', 'tr[ai]n', 'pl[ay]', 'mount[ai]n'], 3,
    'mountain có [ai] ở âm không nhấn nên hạ thành /ɪ/ (hoặc /ə/); paint, train, play được nhấn đọc /eɪ/.', PHON_BOOK),
  P.mc('tap18', 'Chọn từ có phần trong [ ] đọc KHÁC:', ['fu[t]ure', 'pic[t]ure', 'na[t]ion', 'cul[t]ure'], 2,
    'nation có t + io đọc /ʃ/; future, picture, culture có t + ure đọc /tʃə/.', PHON_BOOK),
  P.mc('tap19', 'Chữ [c] trong từ "city" đọc là âm nào?', ['/s/', '/k/', '/ʃ/', '/tʃ/'], 0,
    'Quy tắc: c đứng trước e, i, y đọc là /s/ → city /ˈsɪti/.', PHON_BOOK),
  P.mc('tap20', 'Chữ [c] trong từ "musician" đọc là âm nào?', ['/ʃ/', '/s/', '/k/', '/z/'], 0,
    'Quy tắc: c đứng trước ia, ie, io đọc là /ʃ/ → musician /mjuːˈzɪʃn/.', PHON_BOOK),
  P.mc('tap21', 'Âm [o] không nhấn trong từ "pilot" hạ xuống thành âm nào?', ['/ə/', '/ɒ/', '/əʊ/', '/ɔː/'], 0,
    'Quy tắc hạ giọng: nguyên âm a, o, u ở âm tiết KHÔNG nhấn đọc nhẹ thành /ə/ → pilot /ˈpaɪlət/.', PHON_BOOK),
  P.mc('tap22', 'Từ "Australian" nhấn trọng âm vào âm tiết nào?', ['tra (âm 2)', 'Aus (âm 1)', 'li (âm 3)', 'an (âm 4)'], 0,
    'Quy tắc đuôi -ian: trọng âm rơi ngay vào âm đứng TRƯỚC nó → Aus-TRA-lian.', PHON_BOOK),
  P.mc('tap23', 'Từ "Vietnamese" nhấn trọng âm vào âm tiết nào?', ['mese (âm 4)', 'Viet (âm 1)', 'na (âm 2)', 'Cả 4 âm đều nhau'], 0,
    'Quy tắc đuôi -ese: trọng âm rơi vào CHÍNH đuôi -ese → Viet-na-MESE.', PHON_BOOK),
  P.mc('tap24', 'Từ "nationality" nhấn trọng âm vào âm tiết nào?', ['na (âm 3)', 'na (âm 1)', 'tio (âm 2)', 'ty (âm 5)'], 0,
    'Quy tắc đuôi -ity: trọng âm rơi ngay vào âm đứng TRƯỚC -ity → na-tio-NA-li-ty.', PHON_BOOK),
];

export const TA_QUESTIONS: Question[] = QUESTIONS_TA;

const exam = (id: string, title: string, questionIds: string[]): Exam => ({
  id,
  title,
  source: TA_DE_CUONG_SOURCE,
  durationMin: TA_EXAM_MIN,
  questionIds,
  subject: 'ta',
});

export const TA_EXAMS: Exam[] = [
  // Số 1: đúng các câu trong đề cương
  exam('ta-de-cuong-1', 'Đề cương HK1 số 1', ['tat1', 'tat2', 'tat3', 'tat4', 'tat5', 'tag13', 'tag14', 'tag15', 'tag16',
    'tam1', 'tam2', 'tam3', 'tam4', 'tam6', 'tam7', 'tam8', 'tam9', 'tam16', 'tah2', 'tah3', 'tah4', 'tah7', 'tah9',
    'tav3', 'tav5', 'tad3', 'tad6', 'tad7', 'tas1', 'tas12', 'tal1', 'tal5', 'tal11']),
  // Số 2, 3: phần còn lại của đề cương + câu theo dạng
  exam('ta-de-cuong-2', 'Đề cương HK1 số 2', ['tat6', 'tat7', 'tat8', 'tat9', 'tat10', 'tag1', 'tag7', 'tag17', 'tag18',
    'tam10', 'tam11', 'tam12', 'tam13', 'tam15', 'tam17', 'tam21', 'tam25', 'tam28', 'tah6', 'tah8', 'tah10', 'tah13', 'tah16',
    'tav1', 'tav6', 'tav21', 'tad1', 'tad2', 'tad11', 'tas4', 'tas15', 'tal3', 'tal4', 'tal13']),
  exam('ta-de-cuong-3', 'Đề cương HK1 số 3', ['tat11', 'tat12', 'tat13', 'tat14', 'tak1', 'tak5', 'tag5', 'tag12', 'tag19',
    'tam5', 'tam14', 'tam18', 'tam20', 'tam22', 'tam24', 'tam26', 'tam27', 'tam29', 'tah1', 'tah5', 'tah14', 'tah15', 'tah18',
    'tav9', 'tav12', 'tav26', 'tad9', 'tad15', 'tad16', 'tas6', 'tas13', 'tal7', 'tal9', 'tal15']),
];
