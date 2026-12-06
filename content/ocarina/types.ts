// 공략 데이터 모양을 정해 두는 파일이에요.

/** 블라인드 정보의 종류. 화면에는 종류 라벨만 보여 주고 내용은 눌러야 보여요. */
export type BlindType = "boss" | "reward" | "story" | "ending" | "next";

export type BlindItem = {
  type: BlindType;
  text: string;
};

export type Section = {
  /** 주소에 쓰는 이름 (예: "kokiri-sword") */
  id: string;
  /** 구간 이름. 스포가 없는 말로만 지어요. */
  title: string;
  /** "remake": 리메이크에서 확인함 / "original": 원작 기준, 리메이크 확인 전 */
  version: "remake" | "original";
  /** 이 구간에서 할 일. 순서대로 보여 줘요. */
  steps: string[];
  /** 이 구간을 깨는 데 필요한 아이템·스킬 */
  needs?: string[];
  /** 이 구간에서 만나는 잡몹과 상대법 */
  enemies?: { name: string; tip: string }[];
  /** 가려 둘 정보 */
  blind?: BlindItem[];
};

export type Source = { title: string; url: string };

export type ChapterContent = {
  sections: Section[];
  sources: Source[];
  /** 출처를 어떻게 썼는지 */
  sourceNote: string;
};

export type ChapterMeta = {
  /** 1부터 시작하는 장 번호 */
  number: number;
  /** 한국어 이름 (가칭) */
  title: string;
  /** 원문 이름 */
  original: string;
  content?: ChapterContent;
};
