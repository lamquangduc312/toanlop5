import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import RecordButton from './RecordButton';
import SpeakButton from './SpeakButton';

interface Rule {
  title: string;
  ipa: string;
  how: string;
  examples: { word: string; ipa: string; vi: string }[];
}

const RULES: Rule[] = [
  {
    title: 'Âm "th" vô thanh /θ/ và hữu thanh /ð/',
    ipa: '/θ/ · /ð/',
    how: 'Đặt nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi. /θ/ không rung cổ (think); /ð/ rung cổ (the).',
    examples: [
      { word: 'think', ipa: '/θɪŋk/', vi: 'nghĩ' },
      { word: 'third', ipa: '/θɜːd/', vi: 'thứ ba' },
      { word: 'the', ipa: '/ðə/', vi: 'mạo từ' },
      { word: 'brother', ipa: '/ˈbrʌðə/', vi: 'anh/em trai' },
    ],
  },
  {
    title: 'Phân biệt "s" /s/ và "sh" /ʃ/',
    ipa: '/s/ · /ʃ/',
    how: '/s/ cười nhẹ như chữ x (see); /ʃ/ chu tròn môi đẩy hơi mạnh (she).',
    examples: [
      { word: 'see', ipa: '/siː/', vi: 'nhìn' },
      { word: 'she', ipa: '/ʃiː/', vi: 'cô ấy' },
      { word: 'sandwich', ipa: '/ˈsænwɪtʃ/', vi: 'bánh mì kẹp' },
      { word: 'sharpener', ipa: '/ˈʃɑːpnə/', vi: 'gọt bút chì' },
    ],
  },
  {
    title: 'Bật âm cuối (Ending sounds)',
    ipa: '-t · -d · -k · -p · -ch · -sh',
    how: 'Tiếng Anh bắt buộc bật nhẹ âm cuối để không nhầm từ (nuốt /k/ thì like nghe thành lie).',
    examples: [
      { word: 'flat', ipa: '/flæt/', vi: 'căn hộ' },
      { word: 'write', ipa: '/raɪt/', vi: 'viết' },
      { word: 'like', ipa: '/laɪk/', vi: 'thích' },
      { word: 'watch', ipa: '/wɒtʃ/', vi: 'xem' },
    ],
  },
  {
    title: 'Đuôi -s / -es (động từ ngôi he/she)',
    ipa: '/s/ · /z/ · /ɪz/',
    how: 'Sau p, k, t, f, /θ/ đọc /s/ (likes); sau ch, sh, s, x, z đọc /ɪz/ (watches); còn lại đọc /z/ (reads, goes).',
    examples: [
      { word: 'likes', ipa: '/laɪks/', vi: 'thích' },
      { word: 'reads', ipa: '/riːdz/', vi: 'đọc' },
      { word: 'goes', ipa: '/ɡəʊz/', vi: 'đi' },
      { word: 'watches', ipa: '/ˈwɒtʃɪz/', vi: 'xem' },
    ],
  },
  {
    title: 'Trọng âm từ 2 âm tiết (lớp 5)',
    ipa: 'ˈ đứng trước âm nhấn · ˌ nhấn phụ',
    how: 'Danh từ & tính từ 2 âm thường nhấn âm 1 (ˈsandwich, ˈtower). Động từ & từ chỉ vị trí thường nhấn âm 2 (aˈbove, enˈjoy); trừ ˈunder, ˈlisten, ˈvisit.',
    examples: [
      { word: 'sandwich', ipa: '/ˈsænwɪtʃ/', vi: 'âm 1' },
      { word: 'tower', ipa: '/ˈtaʊə/', vi: 'âm 1' },
      { word: 'above', ipa: '/əˈbʌv/', vi: 'âm 2' },
      { word: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', vi: 'âm 2' },
    ],
  },
];

/** 5 nhóm âm trẻ Việt hay sai (tab Đánh vần): cách đặt lưỡi / môi, nghe mẫu, ghi giọng để so */
export default function PronunciationGuide() {
  const [open, setOpen] = useState(true);
  return (
    <div className="card p-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center gap-2 text-left font-display text-xl font-extrabold text-slate-800"
      >
        <span className="min-w-0 flex-1">👄 Âm khó hay sai</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-3 grid gap-3 border-t-2 border-slate-100 pt-4 md:grid-cols-2">
          {RULES.map((r) => (
            <div key={r.title} className="rounded-2xl border-2 border-slate-100 bg-slate-50/70 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-base font-bold text-slate-800">{r.title}</h4>
                <span className="chip bg-indigo-100 text-xs text-indigo-700">{r.ipa}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{r.how}</p>
              <div className="mt-2.5 space-y-2">
                {r.examples.map((ex) => (
                  <div key={ex.word} className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 pl-3">
                    <div className="min-w-0 flex-1 leading-tight">
                      <span className="font-bold text-slate-800">{ex.word}</span> <span className="text-sm text-indigo-600">{ex.ipa}</span>
                      <span className="block text-xs text-slate-500">{ex.vi}</span>
                    </div>
                    <SpeakButton text={ex.word} />
                    <RecordButton text={ex.word} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
