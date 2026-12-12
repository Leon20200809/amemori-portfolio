export interface ContactLink {
  kind: "commission" | "market" | "instagram";
  service: readonly string[];
  description: string;
  href: string;
}

export const coconalaContactLinks = [
  {
    kind: "commission",
    service: ["ココナラ"],
    description: "イラスト制作サービス",
    href: "https://coconala.com/users/18892",
  },
  {
    kind: "market",
    service: ["ココナラ", "コンテンツマーケット"],
    description: "素材販売",
    href: "https://coconala.com/contents_market/search?user_id=18892",
  },
] as const satisfies readonly ContactLink[];
