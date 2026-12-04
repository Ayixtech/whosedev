import { useSyncExternalStore } from 'react';

let done = false;
const subs = new Set<() => void>();

export function finishIntro() {
  if (done) return;
  done = true;
  subs.forEach((f) => f());
}

// lets the intro play again (used when you scroll back up to the hero)
export function resetIntro() {
  if (!done) return;
  done = false;
  subs.forEach((f) => f());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => {
        subs.delete(cb);
      };
    },
    () => done,
    () => false
  );
}