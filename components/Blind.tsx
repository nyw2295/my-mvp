"use client";

import { useState } from "react";
import type { BlindType } from "@/content/ocarina/types";

// 블라인드 라벨에는 종류만 적고, 이름이나 힌트는 절대 넣지 않아요.
const LABELS: Record<BlindType, string> = {
  boss: "보스 정보",
  reward: "보상 정보",
  story: "스토리 내용",
  ending: "엔딩 내용",
  next: "다음 내용",
};

export function Blind({ type, children }: { type: BlindType; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm"
      >
        <span className="font-medium">
          🙈 {LABELS[type]}
        </span>
        <span className="shrink-0 text-zinc-500">{open ? "다시 가리기" : "눌러서 보기"}</span>
      </button>
      {open && (
        <div className="border-t border-dashed border-zinc-300 px-4 py-3 text-sm leading-relaxed dark:border-zinc-700">
          {children}
        </div>
      )}
    </div>
  );
}
