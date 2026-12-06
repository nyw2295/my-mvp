"use client";

import { setProgress, useProgress } from "@/lib/progress";

// 장의 마지막 구간 아래에 보여 줘요. 누르면 진행도를 다음 장으로 올려요.
export function ChapterDone({ chapter, total }: { chapter: number; total: number }) {
  const progress = useProgress();
  if (progress === undefined) return null;
  if (chapter >= total) return null;
  const next = chapter + 1;
  if (progress !== null && progress >= next) {
    return <p className="text-sm text-zinc-500">진행도: {progress}장까지 기록돼 있어요.</p>;
  }
  return (
    <button
      type="button"
      onClick={() => setProgress(next)}
      className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
    >
      이 장을 끝냈어요 · 진행도를 {next}장으로 올리기
    </button>
  );
}
