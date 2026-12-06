import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "스포없는공략",
  description: "막힌 곳까지만 정확하게, 그 뒤는 가려 두는 게임 공략",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex max-w-xl items-center justify-between px-5 py-3">
            <Link href="/" className="font-semibold tracking-tight">
              🙈 스포없는공략
            </Link>
            <Link href="/about" className="text-sm text-zinc-500">
              소개·출처
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-xl flex-1 px-5 py-6">{children}</main>
        <footer className="mx-auto w-full max-w-xl px-5 py-6 text-xs leading-relaxed text-zinc-500">
          팬이 만든 비공식 공략이에요. 닌텐도와 관계가 없어요. 공략 출처는 각 장 아래와{" "}
          <Link href="/about" className="underline">
            소개·출처
          </Link>
          에 있어요.
        </footer>
      </body>
    </html>
  );
}
