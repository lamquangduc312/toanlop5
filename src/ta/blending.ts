/**
 * Ghép vần – theo mục "Các bước đọc từ" của bộ Đánh Vần Tiếng Anh (Nguyễn Ngọc Nam):
 *  - Từ ngắn: nguyên âm → thêm phụ âm cuối (thành vần) → thêm phụ âm đầu (cả từ).
 *  - Từ dài: khúc quen thuộc / khúc nhấn trước → cả từ.
 * Máy không đọc được phiên âm rời, nên `say` luôn là một TỪ THẬT hoặc tên chữ cái có đúng âm đó
 * (vần /eɪm/ → "aim"). Thêm từ mới: chỉ chọn từ mà mọi bước đều có `say` như vậy.
 */
export interface BlendStep {
  /** Chữ hiện trên nút */
  text: string;
  ipa: string;
  /** Chữ gửi cho máy đọc */
  say: string;
}

export interface BlendWord {
  word: string;
  vi: string;
  steps: BlendStep[];
}

const b = (word: string, vi: string, ...steps: [text: string, ipa: string, say: string][]): BlendWord => ({
  word,
  vi,
  steps: steps.map(([text, ipa, say]) => ({ text, ipa, say })),
});

export const BLEND_SHORT: BlendWord[] = [
  b('game', 'trò chơi', ['a_e', '/eɪ/', 'A'], ['ame', '/eɪm/', 'aim'], ['game', '/ɡeɪm/', 'game']),
  b('late', 'muộn', ['a_e', '/eɪ/', 'A'], ['ate', '/eɪt/', 'eight'], ['late', '/leɪt/', 'late']),
  b('teach', 'dạy', ['ea', '/iː/', 'E'], ['each', '/iːtʃ/', 'each'], ['teach', '/tiːtʃ/', 'teach']),
  b('boat', 'thuyền', ['oa', '/əʊ/', 'oh'], ['oat', '/əʊt/', 'oat'], ['boat', '/bəʊt/', 'boat']),
  b('five', 'số 5', ['i_e', '/aɪ/', 'I'], ['ive', '/aɪv/', "I've"], ['five', '/faɪv/', 'five']),
  b('turn', 'rẽ', ['ur', '/ɜː/', 'err'], ['urn', '/ɜːn/', 'earn'], ['turn', '/tɜːn/', 'turn']),
  b('farm', 'trang trại', ['ar', '/ɑː/', 'are'], ['arm', '/ɑːm/', 'arm'], ['farm', '/fɑːm/', 'farm']),
  b('flat', 'căn hộ', ['at', '/æt/', 'at'], ['flat', '/flæt/', 'flat']),
  b('pink', 'màu hồng', ['ink', '/ɪŋk/', 'ink'], ['pink', '/pɪŋk/', 'pink']),
  b('chess', 'cờ vua', ['ess', '/es/', 'S'], ['chess', '/tʃes/', 'chess']),
  b('tower', 'toà tháp', ['ower', '/aʊə/', 'our'], ['tower', '/ˈtaʊə/', 'tower']),
  b('floor', 'tầng nhà', ['oor', '/ɔː/', 'or'], ['floor', '/flɔː/', 'floor']),
];

export const BLEND_LONG: BlendWord[] = [
  b('reporter', 'phóng viên', ['por', '/ˈpɔː/', 'paw'], ['porter', '/ˈpɔːtə/', 'porter'], ['reporter', '/rɪˈpɔːtə/', 'reporter']),
  b('firefighter', 'lính cứu hoả', ['fire', '/ˈfaɪə/', 'fire'], ['fighter', '/ˈfaɪtə/', 'fighter'], ['firefighter', '/ˈfaɪəfaɪtə/', 'firefighter']),
  b('countryside', 'nông thôn', ['country', '/ˈkʌntri/', 'country'], ['side', '/saɪd/', 'side'], ['countryside', '/ˈkʌntrisaɪd/', 'countryside']),
  b('campsite', 'địa điểm cắm trại', ['camp', '/ˈkæmp/', 'camp'], ['site', '/saɪt/', 'site'], ['campsite', '/ˈkæmpsaɪt/', 'campsite']),
  b('funfair', 'hội chợ giải trí', ['fun', '/ˈfʌn/', 'fun'], ['fair', '/feə/', 'fair'], ['funfair', '/ˈfʌnfeə/', 'funfair']),
  b('gardener', 'người làm vườn', ['garden', '/ˈɡɑːdn/', 'garden'], ['gardener', '/ˈɡɑːdnə/', 'gardener']),
  b('friendly', 'thân thiện', ['friend', '/ˈfrend/', 'friend'], ['friendly', '/ˈfrendli/', 'friendly']),
  b('upstairs', 'trên tầng', ['stairs', '/ˈsteəz/', 'stairs'], ['upstairs', '/ˌʌpˈsteəz/', 'upstairs']),
  b('beside', 'bên cạnh', ['side', '/ˈsaɪd/', 'side'], ['beside', '/bɪˈsaɪd/', 'beside']),
  b('around', 'xung quanh', ['round', '/ˈraʊnd/', 'round'], ['around', '/əˈraʊnd/', 'around']),
  b('address', 'địa chỉ', ['dress', '/ˈdres/', 'dress'], ['address', '/əˈdres/', 'address']),
  b('enjoy', 'thích thú', ['joy', '/ˈdʒɔɪ/', 'joy'], ['enjoy', '/ɪnˈdʒɔɪ/', 'enjoy']),
];
