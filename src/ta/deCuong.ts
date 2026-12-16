/**
 * Thẻ học thuộc – Revision for the first semester (Tiếng Anh lớp 5), TH Đại Kim, năm học 2026–2027
 * (ảnh chụp trong thư mục Tieng_Anh: 1, 2, 4–14 + speak, speak1).
 *  - Từ vựng Unit 1–9 (`ta-u<n>`): đề cương để trống cột WORD, cho phiên âm + nghĩa → bé phải viết được từ.
 *  - Mẫu câu Unit 1–9 (`ta-s<n>`): Lesson 1 + Lesson 2 của mỗi Unit.
 *  - Speaking (`ta-n1-<câu>`, `ta-n2-<câu>`): phiếu "Ôn tập thi HKI – Speaking", câu trả lời theo phần bé đã điền.
 * Cú pháp như src/kh/deCuong.ts: từ khoá trong [ ], nhiều cách viết ngăn bằng |.
 * `say`: nút 🔊 đọc từ khoá (`keys` – thẻ từ vựng) hoặc cả dòng (`lines`); `sayQ`: có nút 🔊 đọc câu hỏi.
 * Mã câu sinh tự động: dc-ta-…-k<n> (điền), dc-ta-…-f (tự nhớ). KHÔNG đổi `id`, KHÔNG chèn từ khoá vào giữa – thêm ở cuối.
 */
import type { MemoCard } from '../kh/deCuong';

export const TA_DE_CUONG_SOURCE = 'Revision for the first semester – Tiếng Anh 5, TH Đại Kim';

const vocab = (n: number, title: string, lines: string[], tip?: string): MemoCard => ({
  id: `ta-u${n}`,
  topicId: 'ta-tu-vung',
  label: `Unit ${n}`,
  q: `Unit ${n}. ${title} – Viết từ tiếng Anh`,
  lines,
  tip,
  say: 'keys',
});

const pattern = (n: number, title: string, lines: string[], tip?: string): MemoCard => ({
  id: `ta-s${n}`,
  topicId: 'ta-mau-cau',
  label: `Unit ${n}`,
  q: `Unit ${n}. ${title} – Mẫu câu`,
  lines,
  tip,
  say: 'lines',
});

const speaking = (topic: 1 | 2, n: number, q: string, lines: string[], tip?: string): MemoCard => ({
  id: `ta-n${topic}-${n}`,
  topicId: 'ta-noi',
  label: `Topic ${topic} · ${n}`,
  q,
  lines,
  tip,
  say: 'lines',
  sayQ: true,
});

export const TA_CARDS: MemoCard[] = [
  // ===== Từ vựng =====
  vocab(1, 'All about me!', [
    '[city] /ˈsɪti/ – thành phố',
    '[class] /klɑːs/ – lớp học',
    '[countryside] /ˈkʌntrisaɪd/ – nông thôn',
    '[dolphin] /ˈdɒlfɪn/ – cá heo',
    '[pink] /pɪŋk/ – màu hồng',
    '[sandwich] /ˈsænwɪtʃ/ – bánh mì kẹp',
    '[table tennis] /ˈteɪbl tenɪs/ – bóng bàn',
  ], 'city: C-I-T-Y (không phải sity) · class: 2 chữ s'),
  vocab(2, 'Our homes', [
    '[building] /ˈbɪldɪŋ/ – toà nhà',
    '[flat] /flæt/ – căn hộ',
    '[house] /haʊs/ – căn nhà',
    '[tower] /ˈtaʊə/ – toà tháp',
  ], 'building: B-U-I-L-D-I-N-G'),
  vocab(3, 'My foreign friends', [
    '[active] /ˈæktɪv/ – năng động, hăng hái',
    '[American] /əˈmerɪkən/ – người Mĩ',
    '[Australian] /ɒˈstreɪliən/ – người Úc',
    '[clever] /ˈklevə/ – thông minh',
    '[friendly] /ˈfrendli/ – thân thiện',
    '[helpful] /ˈhelpfl/ – hay giúp đỡ, tốt bụng',
    '[Malaysian] /məˈleɪʒn/ – người Ma-lai-xi-a',
    '[Japanese] /ˌdʒæpəˈniːz/ – người Nhật Bản',
  ], 'Quốc tịch viết HOA chữ đầu: American, Australian, Malaysian, Japanese'),
  vocab(4, 'Our free time activities', [
    '[always] /ˈɔːlweɪz/ – luôn luôn',
    '[go for a walk] /ˌɡəʊ fər ə ˈwɔːk/ – đi dạo bộ',
    '[often] /ˈɒfn/ – hay, thường',
    '[play the violin] /pleɪ ðə ˌvaɪəˈlɪn/ – chơi đàn vi-ô-lông',
    '[sometimes] /ˈsʌmtaɪmz/ – thỉnh thoảng',
    '[surf the Internet] /sɜːf ði ˈɪntənet/ – lướt mạng',
    '[usually] /ˈjuːʒuəli/ – thường thường',
    '[water the flowers] /ˌwɔːtə ðə ˈflaʊəz/ – tưới hoa',
  ], 'always > usually > often > sometimes > never'),
  vocab(5, 'My future jobs', [
    '[firefighter] /ˈfaɪəfaɪtə/ – lính cứu hoả',
    '[gardener] /ˈɡɑːdnə/ – người làm vườn',
    '[grow flowers] /ɡrəʊ ˈflaʊəz/ – trồng hoa',
    '[report the news] /rɪˈpɔːt ðə njuːz/ – đưa tin',
    '[reporter] /rɪˈpɔːtə/ – phóng viên',
    '[teach children] /tiːtʃ ˈtʃɪldrən/ – dạy trẻ',
    '[writer] /ˈraɪtə/ – nhà văn',
    '[write stories] /raɪt ˈstɔːriz/ – viết truyện',
  ], 'Việc làm + -er = người làm: report → reporter, write → writer, garden → gardener'),
  vocab(6, 'Our school rooms', [
    '[first floor] /fɜːst flɔː/ – tầng một',
    '[go along] /ɡəʊ əˈlɒŋ/ – đi dọc',
    '[go downstairs|downstairs] /daʊnˈsteəz/ – xuống cầu thang',
    '[go past] /ɡəʊ pɑːst/ – đi qua',
    '[go upstairs|upstairs] /ɡəʊ ˌʌpˈsteəz/ – lên cầu thang',
    '[ground floor] /ɡraʊnd flɔː/ – tầng trệt',
    '[second floor] /ˈsekənd flɔː/ – tầng hai',
    '[third floor] /θɜːd flɔː/ – tầng ba',
  ], 'up = lên · down = xuống'),
  vocab(7, 'Our favourite school activities', [
    '[do projects] /duː ˈprɒdʒekts/ – làm bài tập dự án',
    '[fun] /fʌn/ – sự vui thích',
    '[good for group work] /ɡʊd fɔː ˈɡruːp wɜːk/ – tốt cho hoạt động nhóm',
    '[interesting] /ˈɪntrəstɪŋ/ – thú vị',
    '[play games] /pleɪ ɡeɪmz/ – chơi trò chơi',
    '[solve maths problems] /sɒlv mæθs ˈprɒbləmz/ – giải các bài toán',
    '[useful] /ˈjuːsfl/ – có ích, hữu ích',
  ], 'useful: 1 chữ l · interesting: in-ter-est-ing'),
  vocab(8, 'In our classroom', [
    '[above] /əˈbʌv/ – ở phía trên',
    '[beside] /bɪˈsaɪd/ – bên cạnh',
    '[glue stick] /ˈɡluː stɪk/ – keo dán',
    '[in front of] /ɪn frʌnt əv/ – ở đằng trước',
    '[pencil sharpener] /ˈpensl ʃɑːpnə/ – cái gọt bút chì',
    '[set square] /ˈset skweə/ – thước ê-ke',
    '[under] /ˈʌndə/ – ở phía dưới',
  ], 'above ⬆ · under ⬇ · beside ↔ · in front of ⬅ · behind ➡'),
  vocab(9, 'Our outdoor activities', [
    '[aquarium] /əˈkweəriəm/ – thuỷ cung',
    '[campsite] /ˈkæmpsaɪt/ – địa điểm cắm trại',
    '[around] /əˈraʊnd/ – xung quanh',
    '[funfair|fun fair] /ˈfʌnfeə/ – hội chợ giải trí',
    '[play chess] /pleɪ tʃes/ – chơi cờ',
    '[theatre|theater] /ˈθɪətə/ – nhà hát',
    '[watch the fish] /wɒtʃ ðə fɪʃ/ – xem cá',
  ], 'aquarium: A-QU-A-R-I-U-M · theatre: -tre'),

  // ===== Mẫu câu =====
  pattern(1, 'All about me!', [
    'Can you [tell] me about [yourself]?',
    "– I'm [in] Class 5C. I [live] in the city.",
    "What's your [favourite] sport?",
    "– [It's] basketball.",
  ]),
  pattern(2, 'Our homes', [
    'Do you [live] in this building? – Yes, I [do].',
    "Do you live in that flat? – No, I [don't].",
    "What's your [address]?",
    "– It's 45 Ba Trieu [Street].",
  ], 'Do you …? → Yes, I do. / No, I don\'t.'),
  pattern(3, 'My foreign friends', [
    "What [nationality] is he? – He's [Australian].",
    "What nationality is she? – [She's] Malaysian.",
    "What's she [like]? – She's [friendly].",
    "What's he like? – He's [clever].",
  ], 'nationality → quốc tịch · like → tính cách'),
  pattern(4, 'Our free time activities', [
    'What do you like [doing] in your free time?',
    "– I like [playing] the violin.",
    'What do you [do] at the weekend?',
    '– I [usually] listen to music.',
  ], 'like + V-ing'),
  pattern(5, 'My future jobs', [
    'What [would] you like to be in the future?',
    "– [I'd] like to be a doctor.",
    '[Why] would you like to be a doctor?',
    "– [Because] I'd like to help people.",
  ], "I'd like to be a/an + nghề · Why …? → Because …"),
  pattern(6, 'Our school rooms', [
    "[Where's] the library? – It's on the [second] floor.",
    'Could you tell me the [way] to the computer room, please?',
    "– Go [upstairs]. It's on the first floor.",
  ], 'on the … floor'),
  pattern(7, 'Our favourite school activities', [
    'What school activity [does] he like?',
    '– He [likes] reading books.',
    'Why does she like [reading] books?',
    "– Because she [thinks] it's interesting.",
  ], 'he / she + likes, thinks, does'),
  pattern(8, 'In our classroom', [
    'Where [are] the maps?',
    "– [They're] beside the board.",
    '[Whose] crayon is this?',
    "– It's [Linh's].",
  ], "Whose …? → It's + tên + 's"),
  pattern(9, 'Our outdoor activities', [
    'Were you at the theatre? – Yes, we [were].',
    "Were you at the campsite? – No, we [weren't].",
    'What [did] you do yesterday?',
    '– We [played] badminton.',
  ], 'yesterday → was / were, V-ed'),

  // ===== Speaking – Topic 1: Talk about yourself =====
  speaking(1, 1, 'Where do you live?', ['I [live] in the [city].', 'I live in Ha Noi.'], 'the city / the village / the countryside'),
  speaking(1, 2, "What's your address?", ["[It's] CT12A Kim Van Kim Lu, Dinh Cong [Ward], Ha Noi."], "It's + toà nhà + khu + phường (Ward) + thành phố"),
  speaking(1, 3, "What's your favourite school subject?", ["It's [Vietnamese]."], 'Maths / Vietnamese / English / Science / IT / PE'),
  speaking(1, 4, "What's your favourite sport?", ["It's [swimming]."], 'football / basketball / badminton / swimming'),
  speaking(1, 5, 'What do you like doing in your free time?', ['I like [playing] chess.'], 'I like + V-ing'),
  speaking(1, 6, 'What would you like to be in the future?', ["[I'd] like to be a [reporter]."], 'a reporter · an artist (a, e, i, o, u → an)'),
  speaking(1, 9, 'Why would you like to be a reporter?', ["[Because] I'd like to [report] the news."], 'Because I\'d like to + việc làm'),
  // ===== Speaking – Topic 2: Talk about your friend =====
  speaking(2, 1, "What's her name?", ["Her name's [Thao|Thảo]."]),
  speaking(2, 2, 'Which class is she in?', ["She's [in] class 5G."]),
  speaking(2, 3, 'What nationality is she?', ["She's [Vietnamese]."], 'Vietnamese viết liền, không tách Viet Namese'),
  speaking(2, 4, 'What does she like doing in her free time?', ['She [likes] reading books.'], 'She likes + V-ing'),
  speaking(2, 5, 'What does she do at the weekend?', ['She usually [reads] books.'], 'She usually + V-s: reads (không nói "reading")'),
];
