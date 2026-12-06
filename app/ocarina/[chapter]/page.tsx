import Link from "next/link";
import { notFound } from "next/navigation";
import { GAME, chapters, getChapter } from "@/content/ocarina";
import { Sources } from "@/components/Sources";

export function generateStaticParams() {
  return chapters.map((c) => ({ chapter: String(c.number) }));
}

export default async function ChapterPage({ params }: PageProps<"/ocarina/[chapter]">) {
  const { chapter } = await params;
  const meta = getChapter(Number(chapter));
  if (!meta) notFound();

  return (
    <div className="flex flex-col gap-5">
      <Link href={`/${GAME.slug}`} className="text-sm text-zinc-500">
        ← 장 목록
      </Link>
      <h1 className="text-xl font-bold tracking-tight">
        {meta.number}. {meta.title}
      </h1>

      {meta.content ? (
        <>
          <ol className="flex flex-col gap-2">
            {meta.content.sections.map((s, i) => (
              <li key={s.id}>
                <Link
                  href={`/${GAME.slug}/${meta.number}/${s.id}`}
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 px-4 py-3 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
                >
                  <span className="w-6 shrink-0 text-sm text-zinc-500">{i + 1}</span>
                  <span className="flex-1 font-medium">{s.title}</span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ol>
          <Sources content={meta.content} />
        </>
      ) : (
        <p className="rounded-xl bg-zinc-100 px-4 py-6 text-center text-sm text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
          이 장의 공략은 준비 중이에요.
        </p>
      )}
    </div>
  );
}
