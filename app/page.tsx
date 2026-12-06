import Link from "next/link";
import { GAME } from "@/content/ocarina";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 py-6">
      <section className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold leading-snug tracking-tight">
          막힌 곳까지만 정확하게,
          <br />그 뒤는 가려 둘게요.
        </h1>
        <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
          공략을 찾다가 보스 정체나 엔딩을 먼저 본 적 있나요? 여기서는 지금 막힌 구간의 길과 필요한 아이템만 보여 주고,
          보스·보상·스토리는 <b>눌러야</b> 보이게 가려 둬요.
        </p>
      </section>

      <Link
        href={`/${GAME.slug}`}
        className="flex items-center justify-between rounded-2xl border border-zinc-200 px-5 py-4 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
      >
        <span className="flex flex-col">
          <span className="text-xs text-zinc-500">지금 볼 수 있는 게임</span>
          <span className="font-semibold">{GAME.title}</span>
        </span>
        <span aria-hidden>→</span>
      </Link>

      <ul className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        <li>✅ 바로 보여요: 길 안내, 퍼즐 풀이, 필요한 아이템·스킬, 잡몹 상대법</li>
        <li>🙈 가려 둬요: 보스 정체, 클리어 보상, 스토리 사건, 엔딩, 다음 장 이름</li>
      </ul>
    </div>
  );
}
