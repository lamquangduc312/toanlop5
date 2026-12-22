import { ChevronDown, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getActiveVoiceName, getSelectedVoiceURI, listEnglishVoices, setSelectedVoiceURI, speak, type VoiceOption } from '../lib/speech';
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
    how: 'Tiếng Anh bắt buộc bật nhẹ âm cuối để không nhầm từ (vd: write ≠ right nếu nuốt âm).',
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
    how: 'Sau p, k, t, f đọc /s/ (likes); sau ch, sh, s, x, z đọc /ɪz/ (watches); còn lại đọc /z/ (reads, goes).',
    examples: [
      { word: 'likes', ipa: '/laɪks/', vi: 'thích' },
      { word: 'reads', ipa: '/riːdz/', vi: 'đọc' },
      { word: 'goes', ipa: '/ɡəʊz/', vi: 'đi' },
      { word: 'watches', ipa: '/ˈwɒtʃɪz/', vi: 'xem' },
    ],
  },
  {
    title: 'Trọng âm từ 2 âm tiết (lớp 5)',
    ipa: 'ˈ nhấn âm 1 · ˌ nhấn âm 2',
    how: 'Danh từ & tính từ 2 âm thường nhấn âm 1 (ˈsandwich, ˈtower). Động từ & từ chỉ vị trí thường nhấn âm 2 (aˈbove, enˈjoy).',
    examples: [
      { word: 'sandwich', ipa: '/ˈsænwɪtʃ/', vi: 'âm 1' },
      { word: 'tower', ipa: '/ˈtaʊə/', vi: 'âm 1' },
      { word: 'above', ipa: '/əˈbʌv/', vi: 'âm 2' },
      { word: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', vi: 'âm 2' },
    ],
  },
];

/** Hướng dẫn phát âm + Chọn & thử giọng đọc rõ cho iPad */
export default function PronunciationGuide() {
  const [open, setOpen] = useState(false);
  const [voices, setVoices] = useState<VoiceOption[]>(() => listEnglishVoices());
  const [selected, setSelected] = useState<string>(() => getSelectedVoiceURI());
  const [activeName, setActiveName] = useState<string>(() => getActiveVoiceName());

  useEffect(() => {
    const sync = () => {
      setVoices(listEnglishVoices());
      setActiveName(getActiveVoiceName());
    };
    sync();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', sync);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', sync);
    }
  }, []);

  const chooseVoice = (uri: string) => {
    setSelectedVoiceURI(uri);
    setSelected(uri);
    setActiveName(getActiveVoiceName());
    speak('Hello! Let us practice English together.');
  };

  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-2 text-left font-display text-lg font-extrabold text-slate-800"
        >
          <span className="min-w-0 flex-1">🗣️ Hướng dẫn phát âm & Giọng đọc iPad</span>
          <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
        </button>
        <button
          type="button"
          onClick={() => speak('Hello! I like reading English books in my free time.')}
          className="btn btn-white shrink-0 px-3 py-2 text-sm"
        >
          <Volume2 className="h-4 w-4 text-orange-500" /> Thử giọng
        </button>
      </div>

      {open && (
        <div className="mt-4 space-y-4 border-t-2 border-slate-100 pt-4">
          {/* Chọn giọng đọc để khắc phục giọng iPad bị ngạt mũi */}
          <div className="space-y-2 rounded-2xl border-2 border-orange-200 bg-orange-50/70 p-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span className="min-w-0 font-display text-sm font-bold text-orange-800">🎙️ Giọng đang dùng: {activeName}</span>
              {voices.length > 0 && (
                <select
                  value={selected}
                  onChange={(e) => chooseVoice(e.target.value)}
                  aria-label="Chọn giọng đọc tiếng Anh"
                  className="w-full max-w-full rounded-xl border-2 border-orange-200 bg-white px-3 py-2 text-base text-slate-700 outline-none focus:border-orange-400 sm:w-auto sm:max-w-xs"
                >
                  <option value="">Tự động (ưu tiên giọng rõ)</option>
                  {voices.map((v) => (
                    <option key={v.uri} value={v.uri}>
                      {v.name} ({v.lang}){v.quality === 'high' ? ' ★' : ''}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Mẹo iPad: vào <b>Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh</b> tải giọng <b>Daniel (Enhanced)</b> hoặc <b>Samantha (Enhanced)</b> để nghe tự nhiên nhất.
            </p>
          </div>

          {/* 5 quy tắc phát âm trọng tâm lớp 5 */}
          <div className="grid gap-3 md:grid-cols-2">
            {RULES.map((r) => (
              <div key={r.title} className="rounded-2xl border-2 border-slate-100 bg-slate-50/70 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-slate-800">{r.title}</h4>
                  <span className="chip bg-indigo-100 text-xs text-indigo-700">{r.ipa}</span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{r.how}</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {r.examples.map((ex) => (
                    <div key={ex.word} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 pr-3">
                      <SpeakButton text={ex.word} />
                      <div className="leading-tight">
                        <span className="font-bold text-slate-800">{ex.word}</span>{' '}
                        <span className="text-xs text-indigo-600">{ex.ipa}</span>
                        <span className="block text-[11px] text-slate-500">{ex.vi}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
