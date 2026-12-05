# 01. 시장조사

> 조사일: 2026-12-05 · 기준 문서: `00_problem-card.md`
> 근거(출처)를 못 찾은 내용은 **(가정)**이라고 표시했어요.

## 사용한 프롬프트

```
[역할] MVP를 기획하는 1인 메이커로서
[맥락] 내가 풀 문제: 스토리 게임을 처음 하는 게이머가 막힌 부분의 공략을 검색할 때, 엔딩 같은 원치 않는 스포일러까지 함께 보게 된다.
[조건] 웹 검색으로 지금 사람들이 어떻게 풀고 있는지 찾아 줘.
- 직접 경쟁 / 간접 경쟁 / 현상 유지에서 각각 1~2개
- 실제 사용자 글의 불만, 출처 링크·날짜, 못 찾으면 '가정'
[형식] 유형 | 서비스·방법 | 누가 쓰나 | 잘하는 것 | 불만 | 출처·날짜 표
```

## 조사 결과

| 유형 | 서비스·방법 | 누가 쓰나 | 잘하는 것 | 불만 | 출처·날짜 |
| --- | --- | --- | --- | --- | --- |
| 직접 경쟁 | **UHS (Universal Hint System)** — 약한 힌트부터 단계별로 여는 힌트 사이트 | 고전 어드벤처·PC 게임 이용자 **(가정)** | 1988년부터 운영. 필요한 만큼만 힌트를 열어 보는 방식이 이용자에게 호평. 모바일 대응 | 이용자 후기에 "다른 힌트 사이트는 첫 힌트가 너무 막연하거나 너무 많이 알려 준다"는 불만이 나옴. UHS 자체는 오래된 PC 게임 위주, 오프라인 리더 앱은 60일 체험 뒤 유료. 최신 콘솔 게임·한국어 지원은 확인 못 함 **(가정)** | [About UHS](https://www.uhs-hints.com/about/) · [UHS Readers](https://www.uhs-hints.com/readers/) (날짜 미표기) |
| 직접 경쟁 | **Nice Game Hints** — 어드벤처 게임용 단계별 '저스포' 힌트 사이트 (개인 개발자 운영, 오픈소스로 힌트 기고 가능) | 포인트앤클릭 어드벤처 이용자 **(가정)** | 40개 이상 게임 수록. 힌트를 하나씩 열어 보는 구조. 마크다운으로 누구나 힌트 작성 가능 | 운영자도 게임에 내장된 힌트 시스템은 퍼즐이 빠져 있거나 너무 막연한 경우가 많다고 지적. 수록 장르가 어드벤처에 한정되고 영어 전용 **(가정)** | [운영자 글 (Buy Me a Coffee)](https://www.buymeacoffee.com/jrutila/the-hint-system-return-monkey-island-almost-perfect) · [기고 안내](https://www.nicegamehints.com/contribute) · [Game Developer 기고](https://gamedeveloper.com/design/how-and-why-to-write-low-spoiler-hints-for-adventure-games-) (날짜 미표기) |
| 간접 경쟁 | **스포일러 차단 브라우저 확장** (Spoiler Protection 2.0, Unspoiler 등) — 키워드가 들어간 글·이미지를 가림 | 영화·드라마·게임 스포를 피하려는 사람 | 키워드와 연결된 문단·이미지·페이지까지 통째로 가려 줌. Chrome 사용자 약 2만 명, 평점 4.3 | 유튜브가 느려지거나 CPU 100%로 브라우저가 멈춘다는 후기 다수. 차단 중인데도 큰 스포가 화면에 뜬 사례. 반대로 관련 제목을 너무 많이 가려 검색 화면이 엉망이 됨. Chrome 버전 마지막 업데이트가 2020-04-30 | [Firefox 후기](https://addons.mozilla.org/he/firefox/addon/spoiler-protection-2-0/reviews) (작성 시점 기준 4~5년 전) · [Firefox 후기(스포 노출)](https://addons.mozilla.org/uk/firefox/addon/spoiler-protection-2-0/reviews) · [Chrome 웹스토어](https://chrome.google.com/webstore/detail/spoiler-protection-20/eelacikjiplnmdingehjfdjcfegclmkg/related) (2020-04-30 업데이트) · [Kotaku](https://kotaku.com/how-to-protect-yourself-from-unwanted-spoilers-1843141118) (2020) |
| 간접 경쟁 | **일반 공략(인벤·위키·유튜브) + AI 검색 요약** | 막혔을 때 검색하는 대부분의 게이머 | 정보가 가장 많고 빠름. 일부 공략은 스포 구간을 ■■로 가리고 경고 표시 | 위키는 대체로 스포일러를 신경 쓰지 않는다는 의견. 공략 하나를 찾다가 다른 엔딩·추가 챕터까지 줄줄이 알게 된 사례. 구글 AI 요약은 인디 게임에 엉뚱한 공략을 알려 줘 개발사도 곤란해함. AI 요약이 **스포일러**를 띄운 공개 사례는 못 찾음 → 본인 경험(포켓몬·젤다)만 있음 **(가정: 인터뷰로 확인)** | [인벤 스텔라 블레이드 공략](https://www.inven.co.kr/board/party/6220/122) (2025-06-11) · [Tildes: 스포 없는 엔딩 정보](https://tildes.net/~games/1k7n/is_there_a_site_where_i_can_check_if_a_game_has_multiple_endings_or_missable_stuff_without_spoilers) (날짜 미확인) · [Tildes: 실크송](https://tildes.net/~games/1qmc/silksong_shouldve_came_with_a_guide_from_developers) (2025년 이후) · [Game File: 구글 AI 오답](https://www.gamefile.news/p/google-ai-overview-false-tips-trash-goblin) (날짜 미확인) |
| 현상 유지 | **조심조심 피해 가기** — 한 줄씩 스크롤, 키워드 뮤트, SNS·유튜브 끊기 | 스포에 민감한 스토리 게임 이용자 | 돈이 들지 않음. 어느 정도는 막을 수 있음 | 공략 작성자조차 "스포를 피하려면 한 줄씩만 내리면서 조심하라"고 안내. 유튜브 썸네일·제목이 무서워서 SNS를 아예 쉬겠다는 반응. 유튜브 추천 알고리즘이 스포 영상을 띄울 수 있다는 경고 기사 | [디시 엘든링 공략](https://gall.dcinside.com/m/fromsoftware/4320155) (2024-04-21) · [r/zelda 스포 정책 글 댓글](https://lr.eu.psf.lt/r/zelda/comments/12u9ke2/totk_please_read_our_spoiler_policy_for_tears_of) (2023-04-22) · [GameSpot](https://www.gamespot.com/articles/warning-the-legend-of-zelda-tears-of-the-kingdom-spoilers-are-apparently-in-the-wild/1100-6513722/) (2023) |
| 현상 유지 | **공략 따라가다 그냥 감수** — 커뮤니티에 "어디 피해야 해?" 물어보기 | 스토리 순서를 공략에 의존하는 초보 **(가정)** | 커뮤니티가 친절하게 답해 줌 | 공략에서 알려 준 스토리 순서대로 가다가, 길목에 있던 지상화(회상 영상)를 눌러 후반 핵심 장면을 먼저 봐 버림. 남은 스토리를 위해 피해야 할 곳을 다시 물어봄 | [더쿠 젤다 카테고리](https://theqoo.net/zelda/4058808668) (2026-01-12) |

## 정리: 지금 시장에서 보이는 것

1. **"단계별 힌트"라는 해결책은 이미 있다.** UHS, Nice Game Hints가 증명했어요. 하지만 둘 다 **오래된 PC·어드벤처 게임 중심, 영어 전용**이라 포켓몬·젤다 같은 최신 닌텐도 스토리 게임을 하는 한국 게이머에게는 닿지 않아요. **(가정: 한국어 대안 서비스는 이번 조사에서 못 찾음)**
2. **스포를 "가리는" 도구는 품질 문제가 크다.** 확장 프로그램은 느리거나, 못 막거나, 너무 많이 막아요. 그리고 대부분 **PC 브라우저 전용**이에요.
3. **스포는 공략 본문보다 "검색 과정"에서 터진다.** 연관 글, 추천 영상, 썸네일, 다른 엔딩 정보처럼 **찾던 것 옆에 있는 정보**가 문제예요. 문제 카드의 메모와 같은 방향이에요.
4. **빈자리(기회) 후보:** "지금 내가 어디까지 진행했는지"를 기준으로, 그 지점까지만 보여 주는 한국어 공략·힌트 **(가정)**

## 인터뷰에서 확인할 것 (→ `02_interview.md`)

- 실제로 **어디서** 스포를 당했나? (구글 AI 요약 / 연관검색어 / 유튜브 썸네일·댓글 / 위키 / 커뮤니티)
- 막혔을 때 **정답**을 원하나, **살짝 방향만** 원하나?
- 단계별 힌트 사이트(UHS 같은)를 써 본 적 있나? 안 썼다면 왜?
- 스포 차단 확장 프로그램을 써 봤나? 주로 **모바일(스위치 하면서 폰으로 검색)**에서 찾나? **(가정: 휴대용 콘솔 이용자는 폰으로 검색할 것)**
