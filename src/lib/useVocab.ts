/**
 * Lịch ôn từ vựng Tiếng Anh của bé đang học: lưu trên máy + Firestore `taVocab/{mã bé}` (chỉ phụ huynh của bé đọc / ghi).
 * Chưa đăng nhập, mất mạng hoặc chưa cập nhật quy tắc Firestore → vẫn dùng bản trên máy.
 */
import { doc, runTransaction } from 'firebase/firestore';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Attempt } from '../types';
import { db, VOCAB_COLLECTION } from './firebase';
import type { Owner } from './storage';
import { applyAttempts, loadVocabStore, mergeVocabStores, saveVocabStore, type VocabStore } from './taVocab';

/** Gộp bản trên máy với bản trên mạng rồi ghi lại cả hai */
async function syncCloud(owner: Owner, local: VocabStore): Promise<VocabStore> {
  const ref = doc(db!, VOCAB_COLLECTION, owner.childId);
  return runTransaction(db!, async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.data() as Partial<VocabStore> | undefined;
    const cloud: VocabStore = { records: d?.records ?? {}, ignored: d?.ignored ?? {}, ignoredAt: d?.ignoredAt ?? {} };
    const merged = mergeVocabStores(cloud, local);
    tx.set(ref, { ownerUid: owner.uid, ...merged, updatedAt: Date.now() });
    return merged;
  });
}

export interface Vocab {
  store: VocabStore;
  update: (next: VocabStore) => void;
  /** Đổi khi dữ liệu mới về (đổi bé, đồng bộ xong, có bài làm mới) → dựng lại hàng đợi ôn */
  version: string;
  childId: string | null;
  /** Đã lưu trên mạng theo hồ sơ bé */
  cloud: boolean;
}

const SAVE_DELAY = 3000;

export function useVocab(owner: Owner | null, attempts: Attempt[], active: boolean): Vocab {
  const childId = owner?.childId ?? null;
  const [state, setState] = useState(() => ({ childId, store: loadVocabStore(childId) }));
  const [synced, setSynced] = useState<{ childId: string | null; n: number }>({ childId: null, n: 0 });
  // Vừa đổi bé: đọc ngay bản của bé mới, không hiện lịch của bé trước
  const base = useMemo(() => (state.childId === childId ? state.store : loadVocabStore(childId)), [state, childId]);

  const mine = useMemo(
    () => attempts.filter((a) => (childId ? a.studentId === childId : !a.ownerUid)),
    [attempts, childId],
  );
  const store = useMemo(() => applyAttempts(base, mine), [base, mine]);

  const latest = useRef({ owner, store });
  latest.current = { owner, store };
  const timer = useRef<number | null>(null);

  const push = useCallback((o: Owner, s: VocabStore, first: boolean) => {
    if (!db) return;
    syncCloud(o, s)
      .then((merged) => {
        setState((cur) => {
          const now = cur.childId === o.childId ? mergeVocabStores(cur.store, merged) : merged;
          saveVocabStore(o.childId, now);
          return cur.childId === o.childId || latest.current.owner?.childId === o.childId ? { childId: o.childId, store: now } : cur;
        });
        if (first) setSynced((x) => ({ childId: o.childId, n: x.n + 1 }));
      })
      .catch((err) => console.warn('[taVocab] chỉ lưu trên máy này:', (err as { code?: string }).code ?? err));
  }, []);

  const flush = useCallback(() => {
    if (timer.current === null) return;
    window.clearTimeout(timer.current);
    timer.current = null;
    const { owner: o, store: s } = latest.current;
    if (o) push(o, s, false);
  }, [push]);

  // Mở môn Tiếng Anh hoặc đổi bé → lấy lịch ôn từ mạng về
  const uid = owner?.uid;
  useEffect(() => {
    if (!active || !latest.current.owner) return;
    push(latest.current.owner, latest.current.store, true);
    return flush;
  }, [active, childId, uid, push, flush]);

  useEffect(() => {
    const onHide = () => document.visibilityState === 'hidden' && flush();
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, [flush]);

  const update = useCallback(
    (next: VocabStore) => {
      latest.current = { ...latest.current, store: next };
      setState({ childId, store: next });
      saveVocabStore(childId, next);
      if (!childId) return;
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, SAVE_DELAY);
    },
    [childId, flush],
  );

  return { store, update, childId, version: `${childId}:${synced.n}:${mine.length}`, cloud: Boolean(childId) && synced.childId === childId };
}
