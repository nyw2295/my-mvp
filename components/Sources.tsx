import type { ChapterContent } from "@/content/ocarina/types";

export function Sources({ content }: { content: ChapterContent }) {
  return (
    <section className="flex flex-col gap-2 rounded-xl bg-zinc-50 px-4 py-3 text-xs leading-relaxed text-zinc-500 dark:bg-zinc-900">
      <p>{content.sourceNote}</p>
      <ul className="flex flex-col gap-1">
        {content.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer" className="underline">
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
