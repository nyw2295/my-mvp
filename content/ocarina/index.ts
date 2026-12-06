import type { ChapterContent, ChapterMeta } from "./types";
import beginning from "./01-beginning.json";
import dekuTree from "./02-deku-tree.json";
import hyruleCastle from "./03-hyrule-castle.json";

// 장 목록 (Wikibooks 본편 순서). 한국어 이름은 가칭이에요.
// content가 있는 장만 공략을 볼 수 있고, 나머지는 "준비 중"으로 보여요.
export const chapters: ChapterMeta[] = [
  { number: 1, title: "시작 · 코키리 숲", original: "The Beginning", content: beginning as ChapterContent },
  { number: 2, title: "데쿠 나무 속", original: "Inside the Deku Tree", content: dekuTree as ChapterContent },
  { number: 3, title: "하이랄 성", original: "Hyrule Castle", content: hyruleCastle as ChapterContent },
  { number: 4, title: "카카리코 마을", original: "Kakariko Village" },
  { number: 5, title: "고론 시티", original: "Goron City" },
  { number: 6, title: "미혹의 숲", original: "The Lost Woods" },
  { number: 7, title: "도동고의 동굴", original: "Dodongo's Cavern" },
  { number: 8, title: "쟈부쟈부의 배 속", original: "Jabu-Jabu's Belly" },
  { number: 9, title: "시간의 신전", original: "Temple of Time" },
  { number: 10, title: "숲의 신전", original: "Forest Temple" },
  { number: 11, title: "불의 신전", original: "Fire Temple" },
  { number: 12, title: "얼음 동굴", original: "Ice Cavern" },
  { number: 13, title: "물의 신전", original: "Water Temple" },
  { number: 14, title: "우물 밑", original: "Bottom of the Well" },
  { number: 15, title: "그림자 신전", original: "Shadow Temple" },
  { number: 16, title: "게루도의 요새", original: "Gerudo Fortress" },
  { number: 17, title: "영혼의 신전", original: "Spirit Temple" },
  { number: 18, title: "가논성", original: "Ganon's Castle" },
];

export const GAME = {
  slug: "ocarina",
  title: "젤다의 전설 시간의 오카리나",
};

export function getChapter(n: number) {
  return chapters.find((c) => c.number === n);
}
