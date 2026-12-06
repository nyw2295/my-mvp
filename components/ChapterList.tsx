"use client";

import Link from "next/link";
import { useState } from "react";
import { setProgress, useProgress } from "@/lib/progress";

type Item = { number: number; title: string; ready: boolean };

// 장 목록. 진행도 다음 장부터는 이름을 가려요.
// 진행도를 정하지 않았으면 1장만 보여 주고, 하나씩 펼쳐 보며 고르게 해요.
export function ChapterList({ items, gameSlug }: { items: Item[]; gameSlug: string }) {
  const progress = useProgress();
  // 사용자가 직접 펼쳐 본 장 (진행도보다 뒤)
  const [peeked, setPeeked] = useState(0);

  const reached = progress ?? 0;
  // 이름을 보여 줄 마지막 장: 진행도와 직접 펼친 장 중 큰 쪽, 최소 1장
  const visibleUntil = Math.max(1, reached, peeked);
  const nextHidden = items.find((c) => c.number === visibleUntil + 1);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl bg-zinc-100 px-4 py-3 text-sm dark:bg-zinc-900">
        {progress === undefined ? (
          <span className="text-zinc-500">진행도를 불러오는 중…</span>
        ) : progress === null ? (
          <span>
            <b>지금 어디까지 했어요?</b> 해 본 장에서 <b>여기까지 했어요</b>를 눌러 주세요. 그 다음 장부터는 이름도 가려 둘게요.
          </span>
        ) : (
          <span className="flex flex-wrap items-center justify-between gap-2">
            <span>
              내 진행도: <b>{progress}장</b>까지
            </span>
            <button type="button" onClick={() => { setProgress(null); setPeeked(0); }} className="text-zinc-500 underline">
              처음부터 다시 고르기
            </button>
          </span>
        )}
      </div>

      <ol className="flex flex-col gap-2">
        {progress !== undefined &&
          items
            .filter((c) => c.number <= visibleUntil)
            .map((c) => (
              <li key={c.number} className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <Link href={`/${gameSlug}/${c.number}`} className="flex flex-1 items-center gap-3 px-4 py-3">
                  <span className="w-7 shrink-0 text-sm text-zinc-500">{c.number}</span>
                  <span className="flex-1 font-medium">{c.title}</span>
                  {!c.ready && <span className="text-xs text-zinc-400">준비 중</span>}
                </Link>
                {c.number !== progress && (
                  <button
                    type="button"
                    onClick={() => setProgress(c.number)}
                    className="mr-2 shrink-0 rounded-lg px-2 py-1 text-xs text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  >
                    여기까지 했어요
                  </button>
                )}
              </li>
            ))}

        {progress !== undefined && nextHidden && (
          <li>
            <button
              type="button"
              onClick={() => setPeeked(nextHidden.number)}
              className="flex w-full items-center gap-3 rounded-xl border border-dashed border-zinc-300 px-4 py-3 text-left dark:border-zinc-700"
            >
              <span className="w-7 shrink-0 text-sm text-zinc-500">{nextHidden.number}</span>
              <span className="flex-1 font-medium">🙈 다음 장</span>
              <span className="text-xs text-zinc-500">눌러서 이름 보기</span>
            </button>
          </li>
        )}
      </ol>
    </div>
  );
}
