import Link from "next/link";
import { notFound } from "next/navigation";
import { Blind } from "@/components/Blind";
import { ChapterDone } from "@/components/ChapterDone";
import { GAME, chapters, getChapter } from "@/content/ocarina";

export function generateStaticParams() {
  return chapters.flatMap((c) =>
    (c.content?.sections ?? []).map((s) => ({ chapter: String(c.number), section: s.id })),
  );
}

export default async function SectionPage({ params }: PageProps<"/ocarina/[chapter]/[section]">) {
  const { chapter, section } = await params;
  const meta = getChapter(Number(chapter));
  const sections = meta?.content?.sections ?? [];
  const index = sections.findIndex((s) => s.id === section);
  if (!meta || index === -1) notFound();

  const s = sections[index];
  const prev = sections[index - 1];
  const next = sections[index + 1];
  const base = `/${GAME.slug}/${meta.number}`;

  return (
    <article className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link href={base} className="text-sm text-zinc-500">
          ← {meta.number}. {meta.title}
        </Link>
        <h1 className="text-xl font-bold tracking-tight">
          {index + 1}. {s.title}
        </h1>
        <span
          className={`w-fit rounded-full px-2 py-0.5 text-xs ${
            s.version === "remake"
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
              : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
          }`}
        >
          {s.version === "remake" ? "리메이크 확인됨" : "원작 기준 · 리메이크 확인 전"}
        </span>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-zinc-500">이렇게 가요</h2>
        <ol className="flex flex-col gap-3">
          {s.steps.map((step, i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {s.needs && s.needs.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-zinc-500">필요한 것</h2>
          <ul className="flex flex-wrap gap-2">
            {s.needs.map((n) => (
              <li key={n} className="rounded-lg bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-900">
                {n}
              </li>
            ))}
          </ul>
        </section>
      )}

      {s.enemies && s.enemies.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-zinc-500">잡몹</h2>
          <ul className="flex flex-col gap-2">
            {s.enemies.map((e) => (
              <li key={e.name} className="rounded-xl border border-zinc-200 px-4 py-3 text-sm leading-relaxed dark:border-zinc-800">
                <b>{e.name}</b> — {e.tip}
              </li>
            ))}
          </ul>
        </section>
      )}

      {s.blind && s.blind.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-zinc-500">가려 둔 정보</h2>
          {s.blind.map((b, i) => (
            <Blind key={i} type={b.type}>
              {b.text}
            </Blind>
          ))}
        </section>
      )}

      <nav className="flex flex-col gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
        <div className="flex justify-between gap-3 text-sm">
          {prev ? (
            <Link href={`${base}/${prev.id}`} className="text-zinc-600 dark:text-zinc-400">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`${base}/${next.id}`} className="text-right font-medium">
              {next.title} →
            </Link>
          )}
        </div>
        {!next && <ChapterDone chapter={meta.number} total={chapters.length} />}
      </nav>
    </article>
  );
}
