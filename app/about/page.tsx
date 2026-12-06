export default function AboutPage() {
  return (
    <div className="flex flex-col gap-5 leading-relaxed">
      <h1 className="text-xl font-bold tracking-tight">소개·출처</h1>
      <p>
        스포없는공략은 막힌 구간의 길과 필요한 아이템은 바로 보여 주고, 보스·보상·스토리·엔딩은 눌러야 보이게 가려 두는
        팬 공략 서비스예요.
      </p>
      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">공략은 어떻게 만들었나요?</h2>
        <ul className="list-disc pl-5 text-sm text-zinc-600 dark:text-zinc-400">
          <li>공개된 여러 공략에서 사실을 확인한 뒤, 문장을 베끼지 않고 우리 말로 새로 썼어요.</li>
          <li>장마다 참고한 출처를 장 화면 아래에 적어 두었어요.</li>
          <li>
            앞으로 Wikibooks의{" "}
            <a className="underline" href="https://en.wikibooks.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time" target="_blank" rel="noreferrer">
              The Legend of Zelda: Ocarina of Time
            </a>{" "}
            공략(CC BY-SA 3.0)을 바탕으로 옮긴 장은, 그 장의 글을 같은 CC BY-SA 3.0 라이선스로 공개해요.
          </li>
          <li>원작 기준 내용은 &lsquo;원작 기준 · 리메이크 확인 전&rsquo;으로 표시해요.</li>
        </ul>
      </section>
      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">권리 안내</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          젤다의 전설과 관련 명칭·이미지의 권리는 닌텐도에 있어요. 이 사이트는 닌텐도와 관계없는 비공식 팬 사이트예요. 게임
          이미지는 사용하지 않아요.
        </p>
      </section>
    </div>
  );
}
