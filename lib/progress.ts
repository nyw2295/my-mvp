"use client";

// 내 진행도(몇 장까지 했는지)를 이 브라우저에만 저장해요. 로그인 없이 동작해요.
import { useSyncExternalStore } from "react";

const KEY = "spoilerfree:ocarina:progress";
const EVENT = "spoilerfree:progress-change";

function read(): number | null {
  try {
    const v = window.localStorage.getItem(KEY);
    const n = v ? Number(v) : NaN;
    return Number.isInteger(n) && n >= 1 ? n : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/**
 * 진행도를 돌려줘요.
 * - undefined: 아직 브라우저에서 읽기 전 (서버 화면). 이때는 모든 이름을 가려요.
 * - null: 진행도를 아직 정하지 않음
 * - 숫자: 그 장까지 왔음
 */
export function useProgress(): number | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function setProgress(n: number | null) {
  try {
    if (n === null) window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, String(n));
  } catch {
    // 저장이 막힌 브라우저에서는 이번 방문 동안만 기억하지 못해요.
  }
  window.dispatchEvent(new Event(EVENT));
}
