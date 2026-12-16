import { useCallback, useEffect, useRef, useState } from 'react';

type WebkitDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type WebkitElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

function getNativeFullscreen(): Element | null {
  const doc = document as WebkitDocument;
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

async function enterNativeFullscreen() {
  const el = document.documentElement as WebkitElement;
  try {
    if (el.requestFullscreen) await el.requestFullscreen();
    else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
  } catch {
    // Safari iPad / iPhone có thể chặn hoặc không hỗ trợ API gốc → vẫn giữ chế độ toàn khung hình CSS
  }
}

async function exitNativeFullscreen() {
  if (!getNativeFullscreen()) return;
  const doc = document as WebkitDocument;
  try {
    if (doc.exitFullscreen) await doc.exitFullscreen();
    else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
  } catch {
    // Bỏ qua lỗi khi trình duyệt tự thoát trước đó
  }
}

/**
 * Chế độ toàn màn hình khi làm bài (tối ưu iPad):
 * - Ẩn đầu trang web, mở rộng tối đa khung làm bài (100dvh, khóa cuộn nảy).
 * - Thử bật Fullscreen API của trình duyệt nếu hỗ trợ, luôn chạy mượt kể cả khi Safari không cho phép.
 */
export function useQuizFullscreen(active: boolean) {
  const [fullscreen, setFullscreen] = useState(false);
  const wasNative = useRef(false);

  // Rời màn hình làm bài → tự thoát toàn màn hình
  useEffect(() => {
    if (!active) {
      setFullscreen(false);
      wasNative.current = false;
      void exitNativeFullscreen();
    }
  }, [active]);

  // Gắn lớp CSS chống giật / chống cuộn nảy và đặt --header-h = 0px khi đang toàn màn hình
  useEffect(() => {
    const root = document.documentElement;
    if (active && fullscreen) {
      root.classList.add('quiz-fullscreen');
      root.style.setProperty('--header-h', '0px');
    } else {
      root.classList.remove('quiz-fullscreen');
    }
    return () => {
      root.classList.remove('quiz-fullscreen');
    };
  }, [active, fullscreen]);

  // Đồng bộ nếu người dùng bấm Esc / cử chỉ hệ thống để thoát Fullscreen gốc của trình duyệt
  useEffect(() => {
    const onChange = () => {
      const native = Boolean(getNativeFullscreen());
      if (native) {
        wasNative.current = true;
      } else if (wasNative.current) {
        wasNative.current = false;
        setFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);

  const toggle = useCallback(() => {
    if (!active) return;
    setFullscreen((prev) => {
      const next = !prev;
      if (next) void enterNativeFullscreen();
      else {
        wasNative.current = false;
        void exitNativeFullscreen();
      }
      return next;
    });
  }, [active]);

  const exit = useCallback(() => {
    wasNative.current = false;
    setFullscreen(false);
    void exitNativeFullscreen();
  }, []);

  return { fullscreen: active && fullscreen, toggle, exit };
}
