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
  /** Từ quen thuộc không theo quy tắc */
  except?: string;
  words: PhonicsWord[];
}

export interface PhonicsGroup {
  id: string;
  emoji: string;
  title: string;
  short: string;
  summary: string;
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
    rules: [
      {
        id: 'magic-e-vs-short',
        title: 'Âm mở (Magic E) ↔ Âm đóng',
        formula: 'a_e /eɪ/ ↔ a /æ/ · i_e /aɪ/ ↔ i /ɪ/ · o_e /əʊ/ ↔ o /ɒ/ · u_e /juː/ ↔ u /ʌ/',
        except: 'live /lɪv/ · have /hæv/ · above /əˈbʌv/ · some /sʌm/',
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
        except: 'ow → /aʊ/: tower, flower, downstairs · ea → /e/: bread, weather',
        words: [
          { word: 'third', highlight: 'ir', syllables: 'ˈθɜːd ↗', ipa: '/θɜːd/', vi: 'thứ ba', why: 'Nhóm er / ir / ur khi nhấn đều đọc là /ɜː/.' },
          { word: 'surf', highlight: 'ur', syllables: 'ˈsɜːf ↗', ipa: '/sɜːf/', vi: 'lướt (mạng)', why: 'ur khi nhấn đọc là /ɜː/ (giống third, bird).' },
          { word: 'gardener', highlight: 'ar', syllables: 'ˈɡɑːd ↗ · nə ↘', ipa: '/ˈɡɑːdnə/', vi: 'người làm vườn', why: 'ar khi nhấn đọc dài /ɑː/.' },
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
    rules: [
      {
        id: 'suffix-rules',
        title: 'Quy tắc theo hậu tố & Từ 2 âm tiết',
        formula: 'Trước -ia/-ie/-io/-tion/-ic/-ian · Chính -ee/-eer/-ese · 2 âm: Danh/Tính (1) · Động/Vị trí (2)',
        except: 'Nhấn âm 1: under, listen, visit · Nhấn âm 2: giraffe, cartoon, address',
        words: [
          { word: 'Australian', highlight: 'ian', syllables: 'ɒ ↘ · ˈstreɪ ↗ · li ↘ · ən ↘', ipa: '/ɒˈstreɪliən/', vi: 'người Úc', why: 'Đuôi -ian → nhấn ngay âm trước nó (streɪ).' },
          { word: 'Malaysian', highlight: 'ian', syllables: 'mə ↘ · ˈleɪ ↗ · ʒn ↘', ipa: '/məˈleɪʒn/', vi: 'người Malaysia', why: 'Đuôi -ian → nhấn ngay âm trước nó (leɪ).' },
          { word: 'Vietnamese', highlight: 'ese', syllables: 'ˌvjet · nə ↘ · ˈmiːz ↗', ipa: '/ˌvjetnəˈmiːz/', vi: 'người Việt Nam', why: 'Đuôi -ese → nhấn chính âm -ese.' },
          { word: 'Japanese', highlight: 'ese', syllables: 'ˌdʒæ · pə ↘ · ˈniːz ↗', ipa: '/ˌdʒæpəˈniːz/', vi: 'người Nhật Bản', why: 'Đuôi -ese → nhấn chính âm -ese.' },
          { word: 'sandwich', highlight: 'sand', syllables: 'ˈsæn ↗ · wɪtʃ ↘', ipa: '/ˈsænwɪtʃ/', vi: 'bánh mì kẹp', why: 'Danh từ 2 âm tiết → nhấn âm 1.' },
          { word: 'above', highlight: 'bove', syllables: 'ə ↘ · ˈbʌv ↗', ipa: '/əˈbʌv/', vi: 'ở phía trên', why: 'Từ chỉ vị trí 2 âm tiết thường nhấn âm 2 (trừ under).' },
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
    rules: [
      {
        id: 'cgts-rules',
        title: 'Biến hình của c, g, t, s',
        formula: 'c + e/i/y → /s/ · g + e/i/y → /dʒ/ · c/t + ia/io → /ʃ/ · t + ure → /tʃə/',
        except: 'g đọc /ɡ/: get, give, girl, together',
        words: [
          { word: 'city', highlight: 'c', syllables: 'ˈsɪ ↗ · ti ↘', ipa: '/ˈsɪti/', vi: 'thành phố', why: 'c đứng trước i → đọc /s/ (không đọc /k/).' },
          { word: 'pencil', highlight: 'c', syllables: 'ˈpen ↗ · sl ↘', ipa: '/ˈpensl/', vi: 'bút chì', why: 'c đứng trước i → đọc /s/.' },
          { word: 'musician', highlight: 'c', syllables: 'mjuː ↘ · ˈzɪ ↗ · ʃn ↘', ipa: '/mjuːˈzɪʃn/', vi: 'nhạc sĩ', why: 'c đứng trước ia → đọc /ʃ/.' },
          { word: 'class', highlight: 'c', syllables: 'ˈklɑːs ↗', ipa: '/klɑːs/', vi: 'lớp học', why: 'c đứng trước l (không phải e, i, y) → đọc /k/.' },
          { word: 'future', highlight: 't', syllables: 'ˈfjuː ↗ · tʃə ↘', ipa: '/ˈfjuːtʃə/', vi: 'tương lai', why: 'Cụm -ture luôn đọc là /tʃə/.' },
          { word: 'gardener', highlight: 'g', syllables: 'ˈɡɑːd ↗ · nə ↘', ipa: '/ˈɡɑːdnə/', vi: 'người làm vườn', why: 'g đứng trước a → đọc /ɡ/.' },
        ],
      },
      {
        id: 'th-ph-ch',
        title: 'th, ph, ch',
        formula: 'nguyên âm + th + e → /ð/ · th còn lại → /θ/ · ph → /f/ · ch → /tʃ/',
        except: 'th đọc /ð/: the, this, that, they · ch đọc /k/: school',
        words: [
          { word: 'brother', highlight: 'th', syllables: 'ˈbrʌ ↗ · ðə ↘', ipa: '/ˈbrʌðə/', vi: 'anh / em trai', why: 'Nguyên âm + th + e → /ð/: lưỡi giữa hai răng, rung cổ.' },
          { word: 'weather', highlight: 'th', syllables: 'ˈwe ↗ · ðə ↘', ipa: '/ˈweðə/', vi: 'thời tiết', why: 'Nguyên âm + th + e → /ð/.' },
          { word: 'theatre', highlight: 'th', syllables: 'ˈθɪə ↗ · tə ↘', ipa: '/ˈθɪətə/', vi: 'nhà hát', why: 'th đầu từ → /θ/: lưỡi giữa hai răng, chỉ thổi hơi.' },
          { word: 'maths', highlight: 'th', syllables: 'ˈmæθs ↗', ipa: '/mæθs/', vi: 'môn Toán', why: 'th không đứng trước e → /θ/, rồi bật nhẹ /s/.' },
          { word: 'elephants', highlight: 'ph', syllables: 'ˈe ↗ · lɪ ↘ · fənts ↘', ipa: '/ˈelɪfənts/', vi: 'những con voi', why: 'ph luôn đọc là /f/; bật đủ -nts ở cuối.' },
          { word: 'children', highlight: 'ch', syllables: 'ˈtʃɪl ↗ · drən ↘', ipa: '/ˈtʃɪldrən/', vi: 'trẻ em', why: 'ch đọc /tʃ/; âm cuối không nhấn → /ə/.' },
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
    american: { syllables: 'ə ↘ · ˈme ↗ · rɪ ↘ · kən ↘', why: 'Nhấn âm 2 (me); a đầu và a cuối không nhấn → /ə/.' },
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
  // Từ và cụm từ còn lại của Unit 1–9
  Object.assign(extra, {
    house: { syllables: 'ˈhaʊs ↗', why: 'ou + phụ âm → /aʊ/; bật /s/ cuối.' },
    often: { syllables: 'ˈɒ ↗ · fn ↘', why: 't câm; e không nhấn đọc rất nhẹ.' },
    beside: { syllables: 'bɪ ↘ · ˈsaɪd ↗', why: 'Bắt đầu bằng be- → nhấn âm 2; i_e → /aɪ/.' },
    around: { syllables: 'ə ↘ · ˈraʊnd ↗', why: 'a- đầu từ → /ə/, nhấn âm 2; ou → /aʊ/.' },
    under: { syllables: 'ˈʌn ↗ · də ↘', why: 'Ngoại lệ: từ chỉ vị trí nhưng nhấn âm 1.' },
    funfair: { syllables: 'ˈfʌn ↗ · feə ↘', why: 'Từ ghép fun + fair, nhấn âm 1.' },
    'go for a walk': { syllables: 'ˌɡəʊ fər ə ˈwɔːk ↗', why: 'Chữ l trong walk bị câm.' },
    'play the violin': { syllables: 'ˌpleɪ ðə ˌvaɪə ˈlɪn ↗', why: 'i + nguyên âm → /aɪ/; violin nhấn âm cuối.' },
    'surf the internet': { syllables: 'ˈsɜːf ði ˈɪn · tə · net', why: 'ur → /ɜː/; the trước nguyên âm đọc /ði/.' },
    'water the flowers': { syllables: 'ˌwɔːtə ðə ˈflaʊəz', why: '-er → /ə/; flowers: ow → /aʊ/, đuôi s → /z/.' },
    'grow flowers': { syllables: 'ˌɡrəʊ ˈflaʊəz', why: 'grow: ow → /əʊ/ nhưng flowers: ow → /aʊ/.' },
    'report the news': { syllables: 'rɪ ↘ · ˈpɔːt ↗ · ðə · ˈnjuːz ↗', why: 'Bắt đầu bằng re- → nhấn âm 2; news đọc /z/ cuối.' },
    'teach children': { syllables: 'ˌtiːtʃ ˈtʃɪl · drən', why: 'ea → /iː/; ch → /tʃ/.' },
    'write stories': { syllables: 'ˌraɪt ˈstɔː · riz', why: 'w câm; or nhấn → /ɔː/; đuôi s → /z/.' },
    'first floor': { syllables: 'ˌfɜːst ˈflɔː', why: 'ir → /ɜː/; bật đủ -st.' },
    'second floor': { syllables: 'ˈse · kənd ˈflɔː', why: 'c trước o → /k/; o không nhấn → /ə/.' },
    'third floor': { syllables: 'ˌθɜːd ˈflɔː', why: 'th → /θ/, ir → /ɜː/.' },
    'ground floor': { syllables: 'ˌɡraʊnd ˈflɔː', why: 'ou → /aʊ/; bật /d/ cuối.' },
    'go along': { syllables: 'ˌɡəʊ ə ↘ · ˈlɒŋ ↗', why: 'along: a- đầu từ → /ə/, nhấn âm 2.' },
    'go past': { syllables: 'ˌɡəʊ ˈpɑːst', why: 'a trong past đọc dài /ɑː/ (giọng Anh); bật -st.' },
    'go downstairs': { syllables: 'ˌdaʊn ˈsteəz ↗', why: 'ow → /aʊ/; nhấn stairs, đuôi s → /z/.' },
    'go upstairs': { syllables: 'ˌʌp ˈsteəz ↗', why: 'Nhấn stairs; đuôi s → /z/.' },
    'do projects': { syllables: 'ˌduː ˈprɒ · dʒekts', why: 'Danh từ nhấn âm 1; j → /dʒ/; bật đủ -kts.' },
    'play games': { syllables: 'ˌpleɪ ˈɡeɪmz', why: 'ay và a_e cùng đọc /eɪ/; đuôi s → /z/.' },
    'good for group work': { syllables: 'ˌɡʊd fə ˈɡruːp wɜːk', why: 'work: or đọc /ɜː/ (ngoại lệ).' },
    'solve maths problems': { syllables: 'ˌsɒlv ˈmæθs ˈprɒ · bləmz', why: 'th → /θ/; e không nhấn → /ə/.' },
    'glue stick': { syllables: 'ˈɡluː stɪk', why: 'Cụm ghép nhấn từ đầu; ck → /k/.' },
    'set square': { syllables: 'ˈset skweə', why: 'qu → /kw/; are → /eə/.' },
    'in front of': { syllables: 'ɪn ˈfrʌnt əv', why: 'o trong front đọc /ʌ/; of đọc nhẹ /əv/.' },
    'play chess': { syllables: 'ˌpleɪ ˈtʃes', why: 'ch → /tʃ/; ss đọc một /s/.' },
    'watch the fish': { syllables: 'ˌwɒtʃ ðə ˈfɪʃ', why: 'w + a → /ɒ/; tch → /tʃ/, sh → /ʃ/.' },
  });
  return { ...extra, ...map };
})();

// ---------- Nối quy tắc ↔ câu luyện (chủ đề Phát âm `tap`, Trọng âm `tat`) ----------
/** Câu tap / tat mới → thêm mã vào quy tắc tương ứng (npm run check báo nếu quên) */
export const RULE_QUESTIONS: Record<string, string[]> = {
  'schwa-rule': ['tap15', 'tap17', 'tap21'],
  'magic-e-vs-short': ['tap1', 'tap2', 'tap3'],
  'vowel-pairs-r': ['tap4', 'tap16'],
  'suffix-rules': ['tap22', 'tap23', 'tap24', ...Array.from({ length: 14 }, (_, i) => `tat${i + 1}`)],
  'cgts-rules': ['tap5', 'tap6', 'tap7', 'tap12', 'tap13', 'tap14', 'tap18', 'tap19', 'tap20'],
  'th-ph-ch': ['tap11'],
  'silent-letters': ['tap8', 'tap9', 'tap10'],
};
/** Câu trọng âm có âm lướt /ə/ – luyện thêm ở nhóm 1 */
const SCHWA_STRESS = ['tat2', 'tat4', 'tat7', 'tat8', 'tat11', 'tat12', 'tat14'];

export function ruleOfQuestion(questionId: string): PhonicsRule | undefined {
  const ruleId = Object.keys(RULE_QUESTIONS).find((id) => RULE_QUESTIONS[id].includes(questionId));
  return ruleId ? PHONICS_GROUPS.flatMap((g) => g.rules).find((r) => r.id === ruleId) : undefined;
}

/** Câu luyện của một nhóm; nhóm từ lớp 5 (không có câu riêng) → mọi câu phát âm */
export function groupQuestionIds(groupId: string): string[] {
  const group = PHONICS_GROUPS.find((g) => g.id === groupId);
  const ids = group?.rules.flatMap((r) => RULE_QUESTIONS[r.id] ?? []) ?? [];
  if (groupId === 'stress-schwa') return [...ids, ...SCHWA_STRESS];
  return ids.length ? ids : Object.values(RULE_QUESTIONS).flat().filter((id) => id.startsWith('tap'));
}
