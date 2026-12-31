/** So chính tả từ tiếng Anh bé gõ với đáp án */

export const normalizeSpelling = (s: string) =>
  s
    .trim()
    .replace(/[.!?]+$/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

export interface Letter {
  ch: string;
  ok: boolean;
}

export interface SpellingCheck {
  correct: boolean;
  /** Cách viết đúng gần nhất với bài của bé */
  answer: string;
  /** Chữ bé gõ: ok = false → thừa hoặc sai */
  typed: Letter[];
  /** Đáp án: ok = false → bé viết thiếu hoặc sai */
  expected: Letter[];
  /** Đúng chữ nhưng quên viết hoa (American, Japanese…) */
  capital: boolean;
}

/** Đánh dấu các chữ khớp nhau theo đúng thứ tự (dãy con chung dài nhất) */
function align(a: string, b: string): { a: boolean[]; b: boolean[]; score: number } {
  const t = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const ma = new Array<boolean>(a.length).fill(false);
  const mb = new Array<boolean>(b.length).fill(false);
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) {
      ma[i++] = true;
      mb[j++] = true;
    } else if (t[i + 1][j] >= t[i][j + 1]) i++;
    else j++;
  }
  return { a: ma, b: mb, score: t[0][0] };
}

export function checkSpelling(input: string, spellings: string[]): SpellingCheck {
  const typed = input.trim().replace(/[.!?]+$/, '').replace(/\s+/g, ' ').trim();
  const low = typed.toLowerCase();
  const exact = spellings.find((s) => normalizeSpelling(s) === low);
  const answer = exact ?? [...spellings].sort((x, y) => align(low, y.toLowerCase()).score - align(low, x.toLowerCase()).score)[0];
  const m = align(low, answer.toLowerCase());
  return {
    correct: Boolean(exact),
    answer,
    typed: [...typed].map((ch, i) => ({ ch, ok: m.a[i] })),
    expected: [...answer].map((ch, i) => ({ ch, ok: m.b[i] })),
    capital: Boolean(exact) && /[A-Z]/.test(answer) && typed !== answer,
  };
}
