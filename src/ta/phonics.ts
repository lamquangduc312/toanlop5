/**
 * Dữ liệu Đánh Vần Tiếng Anh (tinh gọn từ bộ 5 tập Đánh Vần Tiếng Anh – Nguyễn Ngọc Nam).
 * Tập trung vào 4 bước đọc từ & 5 nhóm quy tắc cốt lõi, dùng ngay từ vựng lớp 5 làm ví dụ.
 */

export interface PhonicsWord {
  word: string;
  /** Phần chữ cái đang học quy tắc (để tô đỏ trên thẻ; viết thường để khớp không phân biệt hoa/thường) */
  highlight: string;
  /** Phiên âm tách âm tiết bằng dấu chấm, kèm ↗ (nhấn) / ↘ (hạ giọng) */
  syllables: string;
  ipa: string;
  vi: string;
  why: string;
}

export interface PhonicsRule {
  id: string;
  title: string;
  formula: string;
  words: PhonicsWord[];
}

export interface PhonicsGroup {
  id: string;
  emoji: string;
  title: string;
  short: string;
  summary: string;
  /** Chủ đề luyện phản xạ tương ứng trong tab Chủ đề */
  practiceTopicId: 'ta-phat-am' | 'ta-trong-am';
  rules: PhonicsRule[];
}

export const PHONICS_STEPS = [
  { step: '①', title: 'Tìm trọng âm', hint: 'Đọc cao, to, dài (↗)' },
  { step: '②', title: 'Đọc nguyên âm nhấn', hint: 'Theo quy tắc mở / đóng / đôi' },
  { step: '③', title: 'Hạ âm không nhấn', hint: 'Đọc nhẹ thành /ə/ hoặc /ɪ/ (↘)' },
  { step: '④', title: 'Soi phụ âm đặc biệt', hint: 'c, g, t, s, th, ch, âm câm' },
] as const;

export const PHONICS_GROUPS: PhonicsGroup[] = [
  {
    id: 'stress-schwa',
    emoji: '🎯',
    title: '1. Trọng âm & Âm lướt /ə/',
    short: 'Trọng âm & /ə/',
    summary: 'Âm nhấn đọc cao-to-dài (↗). Âm không nhấn (a, o, u, -er, -or) hạ giọng nhẹ thành /ə/ (↘).',
    practiceTopicId: 'ta-trong-am',
    rules: [
      {
        id: 'schwa-rule',
        title: 'Nguyên âm không nhấn → hạ thành /ə/ hoặc /ɪ/',
        formula: 'Không nhấn: a, o, u → /ə/ · e, i → /ɪ/ hoặc /ə/ · đuôi -er/-or/-ar → /ə/',
        words: [
          { word: 'pilot', highlight: 'o', syllables: 'ˈpaɪ ↗ · lət ↘', ipa: '/ˈpaɪlət/', vi: 'phi công', why: 'Nhấn âm 1 (paɪ), âm o không nhấn hạ thành /ə/.' },
          { word: 'elephant', highlight: 'a', syllables: 'ˈe ↗ · lɪ ↘ · fənt ↘', ipa: '/ˈelɪfənt/', vi: 'con voi', why: 'Nhấn âm 1 (e), âm e/i → /ɪ/, âm a → /ə/.' },
          { word: 'teacher', highlight: 'er', syllables: 'ˈtiː ↗ · tʃə ↘', ipa: '/ˈtiːtʃə/', vi: 'giáo viên', why: 'Đuôi -er cuối từ không nhấn luôn đọc nhẹ /ə/.' },
          { word: 'doctor', highlight: 'or', syllables: 'ˈdɒk ↗ · tə ↘', ipa: '/ˈdɒktə/', vi: 'bác sĩ', why: 'Đuôi -or cuối từ không nhấn đọc nhẹ /ə/.' },
          { word: 'dolphin', highlight: 'i', syllables: 'ˈdɒl ↗ · fɪn ↘', ipa: '/ˈdɒlfɪn/', vi: 'cá heo', why: 'Nhấn âm 1 (dɒl), âm i không nhấn đọc nhẹ /ɪ/.' },
          { word: 'aquarium', highlight: 'a', syllables: 'ə ↘ · ˈkweə ↗ · ri ↘ · əm ↘', ipa: '/əˈkweəriəm/', vi: 'thuỷ cung', why: 'a đầu & u cuối không nhấn → /ə/, nhấn trước -ium.' },
        ],
      },
    ],
  },
  {
    id: 'stressed-vowels',
    emoji: '🔤',
    title: '2. Nguyên âm khi ĐƯỢC NHẤN',
    short: 'Nguyên âm nhấn',
    summary: 'Phân biệt âm mở (có chữ e câm cuối hoặc nguyên âm đôi) với âm đóng (1 nguyên âm + phụ âm) và nguyên âm + r.',
    practiceTopicId: 'ta-phat-am',
    rules: [
      {
        id: 'magic-e-vs-short',
        title: 'Âm mở (Magic E) ↔ Âm đóng',
        formula: 'a_e /eɪ/ ↔ a /æ/ · i_e /aɪ/ ↔ i /ɪ/ · o_e /əʊ/ ↔ o /ɒ/ · u_e /juː/ ↔ u /ʌ/',
        words: [
          { word: 'game', highlight: 'a', syllables: 'ˈɡeɪm ↗', ipa: '/ɡeɪm/', vi: 'trò chơi', why: 'Có e câm cuối (a_e) → a đọc thành /eɪ/.' },
          { word: 'flat', highlight: 'a', syllables: 'ˈflæt ↗', ipa: '/flæt/', vi: 'căn hộ', why: 'Âm đóng (a + t) → a đọc ngắn /æ/.' },
          { word: 'write', highlight: 'i', syllables: 'ˈraɪt ↗', ipa: '/raɪt/', vi: 'viết', why: 'Có e câm cuối (i_e) → i đọc thành /aɪ/.' },
          { word: 'pink', highlight: 'i', syllables: 'ˈpɪŋk ↗', ipa: '/pɪŋk/', vi: 'màu hồng', why: 'Âm đóng (i + nk) → i đọc ngắn /ɪ/.' },
          { word: 'useful', highlight: 'u', syllables: 'ˈjuːs ↗ · fʊl ↘', ipa: '/ˈjuːsfʊl/', vi: 'hữu ích', why: 'Mẫu u_e → u đọc thành /juː/.' },
          { word: 'fun', highlight: 'u', syllables: 'ˈfʌn ↗', ipa: '/fʌn/', vi: 'vui thích', why: 'Âm đóng (u + n) → u đọc ngắn /ʌ/.' },
        ],
      },
      {
        id: 'vowel-pairs-r',
        title: 'Nguyên âm đôi & Nguyên âm + R',
        formula: 'ee/ea → /iː/ · ai/ay → /eɪ/ · oa/ow → /əʊ/ · er/ir/ur → /ɜː/ · ar → /ɑː/ · or → /ɔː/',
        words: [
          { word: 'third', highlight: 'ir', syllables: 'ˈθɜːd ↗', ipa: '/θɜːd/', vi: 'thứ ba', why: 'Nhóm er / ir / ur khi nhấn đều đọc là /ɜː/.' },
          { word: 'surf', highlight: 'ur', syllables: 'ˈsɜːf ↗', ipa: '/sɜːf/', vi: 'lướt (mạng)', why: 'ur khi nhấn đọc là /ɜː/ (giống third, bird).' },
          { word: 'gardener', highlight: 'ar', syllables: 'ˈɡɑː ↗ · dən ↘ · ə ↘', ipa: '/ˈɡɑːdnə/', vi: 'người làm vườn', why: 'ar khi nhấn đọc dài /ɑː/.' },
          { word: 'floor', highlight: 'oor', syllables: 'ˈflɔː ↗', ipa: '/flɔː/', vi: 'tầng nhà', why: 'or / oor đọc là /ɔː/.' },
          { word: 'read', highlight: 'ea', syllables: 'ˈriːd ↗', ipa: '/riːd/', vi: 'đọc', why: 'Cặp ea thường đọc là /iː/ dài.' },
          { word: 'paint', highlight: 'ai', syllables: 'ˈpeɪnt ↗', ipa: '/peɪnt/', vi: 'vẽ / sơn', why: 'Cặp ai / ay đọc là /eɪ/.' },
        ],
      },
    ],
  },
  {
    id: 'suffix-stress',
    emoji: '🏷️',
    title: '3. Nhìn đuôi biết ngay Trọng âm',
    short: 'Đuôi trọng âm',
    summary: 'Nhìn đuôi từ hoặc loại từ (Danh/Tính vs Động/Giới từ) để đặt đúng dấu nhấn ngay lập tức.',
    practiceTopicId: 'ta-trong-am',
    rules: [
      {
        id: 'suffix-rules',
        title: 'Quy tắc theo hậu tố & Từ 2 âm tiết',
        formula: 'Trước -ia/-ie/-io/-tion/-ic/-ian · Chính -ee/-eer/-ese · 2 âm: Danh/Tính (1) · Động/Vị trí (2)',
        words: [
          { word: 'Australian', highlight: 'ian', syllables: 'ɒ ↘ · ˈstreɪ ↗ · li ↘ · ən ↘', ipa: '/ɒˈstreɪliən/', vi: 'người Úc', why: 'Đuôi -ian → nhấn ngay âm trước nó (streɪ).' },
          { word: 'Malaysian', highlight: 'ian', syllables: 'mə ↘ · ˈleɪ ↗ · ʒn ↘', ipa: '/məˈleɪʒn/', vi: 'người Malaysia', why: 'Đuôi -ian → nhấn ngay âm trước nó (leɪ).' },
          { word: 'Vietnamese', highlight: 'ese', syllables: 'ˌvjet · nə ↘ · ˈmiːz ↗', ipa: '/ˌvjetnəˈmiːz/', vi: 'người Việt Nam', why: 'Đuôi -ese → nhấn chính âm -ese.' },
          { word: 'Japanese', highlight: 'ese', syllables: 'ˌdʒæ · pə ↘ · ˈniːz ↗', ipa: '/ˌdʒæpəˈniːz/', vi: 'người Nhật Bản', why: 'Đuôi -ese → nhấn chính âm -ese.' },
          { word: 'sandwich', highlight: 'sand', syllables: 'ˈsæn ↗ · wɪtʃ ↘', ipa: '/ˈsænwɪtʃ/', vi: 'bánh mì kẹp', why: 'Danh từ 2 âm tiết → nhấn âm 1.' },
          { word: 'above', highlight: 'bove', syllables: 'ə ↘ · ˈbʌv ↗', ipa: '/əˈbʌv/', vi: 'ở phía trên', why: 'Từ chỉ vị trí 2 âm tiết → nhấn âm 2.' },
        ],
      },
    ],
  },
  {
    id: 'consonant-shift',
    emoji: '🪄',
    title: '4. Phụ âm "biến hình" & Âm câm',
    short: 'Phụ âm & Âm câm',
    summary: 'Phụ âm c, g, t, s thay đổi cách đọc theo chữ đứng sau; chữ cái câm ở đầu/cuối từ không được đọc.',
    practiceTopicId: 'ta-phat-am',
    rules: [
      {
        id: 'cgts-rules',
        title: 'Biến hình của c, g, t, s',
        formula: 'c + e/i/y → /s/ · g + e/i/y → /dʒ/ · c/t + ia/io → /ʃ/ · t + ure → /tʃə/',
        words: [
          { word: 'city', highlight: 'c', syllables: 'ˈsɪ ↗ · ti ↘', ipa: '/ˈsɪti/', vi: 'thành phố', why: 'c đứng trước i → đọc /s/ (không đọc /k/).' },
          { word: 'pencil', highlight: 'c', syllables: 'ˈpen ↗ · sl ↘', ipa: '/ˈpensl/', vi: 'bút chì', why: 'c đứng trước i → đọc /s/.' },
          { word: 'musician', highlight: 'c', syllables: 'mjuː ↘ · ˈzɪ ↗ · ʃn ↘', ipa: '/mjuːˈzɪʃn/', vi: 'nhạc sĩ', why: 'c đứng trước ia → đọc /ʃ/.' },
          { word: 'class', highlight: 'c', syllables: 'ˈklɑːs ↗', ipa: '/klɑːs/', vi: 'lớp học', why: 'c đứng trước l (không phải e, i, y) → đọc /k/.' },
          { word: 'future', highlight: 't', syllables: 'ˈfjuː ↗ · tʃə ↘', ipa: '/ˈfjuːtʃə/', vi: 'tương lai', why: 'Cụm -ture luôn đọc là /tʃə/.' },
          { word: 'gardener', highlight: 'g', syllables: 'ˈɡɑː ↗ · dən ↘ · ə ↘', ipa: '/ˈɡɑːdnə/', vi: 'người làm vườn', why: 'g đứng trước a → đọc /ɡ/.' },
        ],
      },
      {
        id: 'silent-letters',
        title: 'Chữ cái câm (Không đọc)',
        formula: 'wr- (bỏ w) · kn- (bỏ k) · -mb (bỏ b) · -gh- (thường câm)',
        words: [
          { word: 'writer', highlight: 'w', syllables: 'ˈraɪ ↗ · tə ↘', ipa: '/ˈraɪtə/', vi: 'nhà văn', why: 'Cụm wr- ở đầu từ: chữ w bị câm, đọc từ r.' },
          { word: 'know', highlight: 'k', syllables: 'ˈnəʊ ↗', ipa: '/nəʊ/', vi: 'biết', why: 'Cụm kn- ở đầu từ: chữ k bị câm, đọc từ n.' },
          { word: 'climb', highlight: 'b', syllables: 'ˈklaɪm ↗', ipa: '/klaɪm/', vi: 'leo trèo', why: 'Cụm -mb ở cuối từ: chữ b bị câm.' },
          { word: 'firefighter', highlight: 'gh', syllables: 'ˈfaɪə ↗ · faɪ ↗ · tə ↘', ipa: '/ˈfaɪəfaɪtə/', vi: 'lính cứu hoả', why: 'Cụm gh giữa từ thường câm, giữ âm /aɪ/ dài.' },
        ],
      },
    ],
  },
  {
    id: 'grade5-lab',
    emoji: '🔬',
    title: '5. Xưởng mổ xẻ từ Lớp 5',
    short: 'Mổ xẻ từ Lớp 5',
    summary: 'Áp dụng đủ 4 bước cho các từ dài, khó nhớ nhất trong Unit 1–9 Tiếng Anh lớp 5.',
    practiceTopicId: 'ta-phat-am',
    rules: [
      {
        id: 'lab-words',
        title: 'Từ dài dễ sai chính tả & phát âm (Unit 1–9)',
        formula: 'Tách từng âm tiết → xác định ↗ / ↘ → ghép đọc trôi chảy',
        words: [
          { word: 'countryside', highlight: 'ou', syllables: 'ˈkʌn ↗ · tri ↘ · saɪd ↘', ipa: '/ˈkʌntrisaɪd/', vi: 'nông thôn', why: 'ou đọc /ʌ/ (như cousin), y → /ɪ/, i_e → /aɪ/.' },
          { word: 'interesting', highlight: 'in', syllables: 'ˈɪn ↗ · trə ↘ · stɪŋ ↘', ipa: '/ˈɪntrəstɪŋ/', vi: 'thú vị', why: 'Nhấn âm 1 (ɪn), âm e giữa lướt nhẹ hoặc nuốt âm.' },
          { word: 'reporter', highlight: 'por', syllables: 'rɪ ↘ · ˈpɔː ↗ · tə ↘', ipa: '/rɪˈpɔːtə/', vi: 'phóng viên', why: 're- không nhấn → /rɪ/, nhấn âm 2 (pɔː), -er → /ə/.' },
          { word: 'nationality', highlight: 'al', syllables: 'ˌnæ · ʃə ↘ · ˈnæ ↗ · lə ↘ · ti ↘', ipa: '/ˌnæʃəˈnæləti/', vi: 'quốc tịch', why: 'Đuôi -ity → nhấn ngay âm trước nó (næ), t + io → /ʃ/.' },
          { word: 'activity', highlight: 'tiv', syllables: 'æk ↘ · ˈtɪ ↗ · və ↘ · ti ↘', ipa: '/ækˈtɪvəti/', vi: 'hoạt động', why: 'Đuôi -ity → nhấn ngay âm trước nó (tɪ).' },
          { word: 'favourite', highlight: 'fa', syllables: 'ˈfeɪ ↗ · və ↘ · rɪt ↘', ipa: '/ˈfeɪvərɪt/', vi: 'yêu thích', why: 'Nhấn âm 1 (feɪ), ou không nhấn hạ thành /ə/.' },
        ],
      },
    ],
  },
];

/** Bảng mổ xẻ nhanh để hiển thị ở mặt sau Flashcard SM-2 */
export const WORD_BREAKDOWN: Record<string, { syllables: string; why: string }> = (() => {
  const map: Record<string, { syllables: string; why: string }> = {};
  for (const g of PHONICS_GROUPS) {
    for (const r of g.rules) {
      for (const w of r.words) {
        map[w.word.toLowerCase()] = { syllables: w.syllables, why: w.why };
      }
    }
  }
  // Bổ sung thêm các từ quan trọng trong Unit 1–9
  const extra: Record<string, { syllables: string; why: string }> = {
    american: { syllables: 'ə ↘ · ˈme ↗ · rɪ ↘ · kən ↘', why: 'Đuôi -an → nhấn âm trước (me), a đầu → /ə/.' },
    friendly: { syllables: 'ˈfrend ↗ · li ↘', why: 'ie đọc /e/ (ngoại lệ quen thuộc), nhấn âm 1.' },
    helpful: { syllables: 'ˈhelp ↗ · fʊl ↘', why: 'Tính từ 2 âm tiết nhấn âm 1 (help).' },
    clever: { syllables: 'ˈkle ↗ · və ↘', why: 'Đuôi -er không nhấn hạ thành /ə/.' },
    active: { syllables: 'ˈæk ↗ · tɪv ↘', why: 'Tính từ 2 âm tiết nhấn âm 1; -ive không nhấn → /ɪv/.' },
    always: { syllables: 'ˈɔːl ↗ · weɪz ↘', why: 'al đọc /ɔːl/, ay đọc /eɪ/.' },
    usually: { syllables: 'ˈjuː ↗ · ʒu ↘ · ə ↘ · li ↘', why: 's giữa 2 nguyên âm đọc /ʒ/, nhấn âm 1.' },
    sometimes: { syllables: 'ˈsʌm ↗ · taɪmz ↘', why: 'o đọc /ʌ/ (như come), i_e đọc /aɪ/.' },
    building: { syllables: 'ˈbɪl ↗ · dɪŋ ↘', why: 'ui đọc /ɪ/ (âm u câm), nhấn âm 1.' },
    tower: { syllables: 'ˈtaʊ ↗ · ə ↘', why: 'Danh từ 2 âm tiết nhấn âm 1; ow → /aʊ/, -er → /ə/.' },
    campsite: { syllables: 'ˈkæmp ↗ · saɪt ↘', why: 'Danh từ ghép nhấn âm 1 (camp); i_e đọc /aɪ/.' },
    theatre: { syllables: 'ˈθɪə ↗ · tə ↘', why: 'th vô thanh /θ/ (thổi hơi nhẹ), -tre đọc /tə/.' },
    'pencil sharpener': { syllables: 'ˈpen.sl ˈʃɑː.pə.nə', why: 'c + i → /s/ (pencil); sh → /ʃ/, ar → /ɑː/.' },
    'table tennis': { syllables: 'ˈteɪ.bl ˈte.nɪs', why: 'a mở (a_e/a_l) → /eɪ/; nhấn âm 1 cả 2 từ.' },
  };
  return { ...extra, ...map };
})();
