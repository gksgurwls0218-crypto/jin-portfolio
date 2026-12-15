import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";

const META: Record<Locale, Metadata> = {
  en: {
    title: "K League 1 2026, Club by Club (Korean edition) | Jin",
    description:
      "All 12 K League 1 clubs read through the same frame across 228 league matches: the season story, in possession, out of possession, set pieces, and as the score changes. Home teams won 33.8% of matches, the lowest share in 14 seasons since 2013, and 32.5% were drawn, the highest. Cross-checked against three sources. Korean edition.",
  },
  ko: {
    title: "데이터가 말하는 K리그1 2026, 12팀 편 | Jin",
    description:
      "K리그1 2026 정규리그 228경기를 12개 구단 모두 같은 틀로 읽었다. 시즌 이야기, 공을 가졌을 때, 공이 없을 때, 공이 멈췄을 때, 스코어가 바뀔 때. 홈팀이 이긴 비율 33.8%는 2013년 이후 14시즌 중 가장 낮았고, 무승부 비율 32.5%는 가장 높았다. 세 출처(연맹 경기기록부, 포털 부가기록, 이벤트) 교차 검증.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return META[isLocale(locale) ? locale : "en"];
}

// 「데이터가 말하는」 시리즈 29편 — 데이터가 말하는 K리그1 2026, 12팀 편. 국문판만 있다(영문 주소도 국문판을 연다).
// 자체 완결형 HTML: /public/data-kleague1-2026.ko.html (원본: 리그전체/2026/season_report/k1_v2/K리그1_2026_시즌리포트_12팀.html)
export default async function KLeague1SeasonPage() {
  const src = "/data-kleague1-2026.ko.html";

  return (
    <div style={{ background: "var(--stage)", paddingTop: 62, minHeight: "100vh" }}>
      <iframe
        src={src}
        title="데이터가 말하는 K리그1 2026, 12팀 편"
        style={{ width: "100%", height: "calc(100vh - 62px)", border: "none", display: "block" }}
      />
    </div>
  );
}
