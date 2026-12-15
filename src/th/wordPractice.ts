/**
 * Bài thực hành 4 (đề cương HK1 Tin học): soạn văn bản trong Word – phông Times New Roman, cỡ 14,
 * một số cụm chữ đậm / nghiêng / gạch chân đúng như mẫu.
 * Cụm cần định dạng viết trong ngoặc: [b:…] đậm, [i:…] nghiêng, [u:…] gạch chân, [bi:…] đậm + nghiêng.
 */
export interface WordTask {
  id: string;
  title: string;
  author: string;
  /** Hình trong bài mẫu (để nhắc vị trí chèn ảnh) */
  picture: { emoji: string; side: 'left' | 'right' };
  text: string;
}

export const WORD_FONT = 'Times New Roman';
export const WORD_SIZE = 14;

export const WORD_TASKS: WordTask[] = [
  {
    id: 'mam-non',
    title: 'Bài thực hành 1. MẦM NON',
    author: 'Võ Quảng',
    picture: { emoji: '🌱', side: 'right' },
    text:
      'Mùa đông đã qua, mùa xuân bắt đầu trở về. Những tia nắng ấm áp chiếu xuống mặt đất, làm tan những giọt sương còn đọng trên lá. ' +
      'Dưới lớp lá khô, những mầm cây nhỏ bé đang âm thầm thức dậy. Từng chiếc lá non [b:xanh biếc] nhú lên, đón ánh sáng mặt trời. ' +
      'Những cành cây khẳng khiu ngày nào giờ đã xuất hiện những chồi non [i:mơn mởn]. Gió xuân thổi nhẹ làm những chiếc lá [u:rung rinh]. ' +
      'Trên vòm cây, chim chóc bắt đầu chuyền cành và hót líu lo. Cả khu rừng như bừng tỉnh sau một giấc ngủ dài. Mọi vật đều tràn đầy sức sống.',
  },
  {
    id: 'bon-mua',
    title: 'Bài thực hành 2. BỐN MÙA TRONG ÁNH NƯỚC',
    author: 'Lê Phương Liên',
    picture: { emoji: '🏯', side: 'left' },
    text:
      'Hồ Gươm mỗi mùa lại mang một vẻ đẹp riêng. Mùa xuân, mặt hồ [b:trong xanh], những hàng cây ven hồ đâm chồi nảy lộc. ' +
      'Khi mùa hè đến, ánh nắng vàng chiếu xuống mặt nước, làm hồ [i:lấp lánh]. Mùa thu, bầu trời cao và trong hơn. ' +
      'Những chiếc lá vàng nhẹ nhàng rơi xuống mặt nước, tạo nên khung cảnh [u:thật thơ mộng]. Gió thu thổi nhè nhẹ làm mặt hồ gợn sóng [i:lăn tăn]. ' +
      'Khi mùa đông về, làn sương mỏng phủ trên mặt hồ. Dù ở mùa nào, Hồ Gươm vẫn mang vẻ đẹp dịu dàng, cổ kính và [bi:thân thương].',
  },
];

export interface WordToken {
  /** Chữ (không có dấu câu) – phần được định dạng */
  word: string;
  /** Dấu câu dính sau chữ (không định dạng) */
  tail: string;
  b: boolean;
  i: boolean;
  u: boolean;
}

/** Tách bài thành từng tiếng kèm định dạng mẫu */
export function tokenize(text: string): WordToken[] {
  const out: WordToken[] = [];
  const re = /\[(b|i|u|bi):([^\]]+)\]|(\S+)/g;
  for (const m of text.matchAll(re)) {
    const style = m[1] ?? '';
    for (const raw of (m[2] ?? m[3]).split(' ')) {
      const [, word, tail] = raw.match(/^(.*?)([.,;:!?…]*)$/)!;
      out.push({ word, tail, b: style.includes('b'), i: style.includes('i'), u: style.includes('u') });
    }
  }
  // Dấu câu ngay sau cụm định dạng: "[b:trong xanh]," → gắn vào tiếng cuối của cụm
  for (let k = 1; k < out.length; k++)
    if (!out[k].word && out[k].tail) {
      out[k - 1].tail += out[k].tail;
      out.splice(k--, 1);
    }
  return out;
}
