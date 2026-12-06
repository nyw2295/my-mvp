import { ChapterList } from "@/components/ChapterList";
import { GAME, chapters } from "@/content/ocarina";

export default function GamePage() {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-xl font-bold tracking-tight">{GAME.title}</h1>
      <ChapterList
        gameSlug={GAME.slug}
        items={chapters.map((c) => ({ number: c.number, title: c.title, ready: Boolean(c.content) }))}
      />
    </div>
  );
}
