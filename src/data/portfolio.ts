export const chapters = [
  { id: "about", title: "ABOUT ME" },
  { id: "asakusa-book", title: "絵本~旅する浅草屋台~" },
  { id: "line", title: "LINEスタンプ・絵文字" },
  { id: "greetings", title: "季節の挨拶テンプレート素材" },
  { id: "characters", title: "キャラクターデザイン" },
  { id: "regional", title: "地域の魅力を伝えるイラスト提案" },
  { id: "game", title: "ゲームイラスト" },
  { id: "illustrations", title: "イラスト素材" },
  { id: "social", title: "SNS用イラスト" },
  { id: "discord", title: "Discord絵文字無料配布" },
].map((chapter, index) => ({
  ...chapter,
  number: String(index + 1).padStart(2, "0") + ".",
}));

export type Chapter = (typeof chapters)[number];
