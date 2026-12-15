import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";

const META: Record<Locale, Metadata> = {
  en: {
    title: "K League 2 2026, Club by Club (Korean edition) | Jin",
    description:
      "All 17 K League 2 clubs read through the same frame across 272 league matches: the season story, in possession, out of possession, set pieces, and as the score changes. Each club is described by the numbers that set it apart. Cross-checked against three sources. Korean edition.",
  },
  ko: {
    title: "데이터가 말하는 K리그2 2026, 17팀 편 | Jin",
    description:
      "K리그2 2026 정규리그 272경기를 17개 구단 모두 같은 틀로 읽었다. 시즌 이야기, 공을 가졌을 때, 공이 없을 때, 공이 멈췄을 때, 스코어가 바뀔 때. 팀마다 가장 두드러진 숫자에서 특징과 장단점을 찾았다. 세 출처(연맹 경기기록부, 포털 부가기록, 이벤트) 교차 검증.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return META[isLocale(locale) ? locale : "en"];
}

// 「데이터가 말하는」 시리즈 30편 — 데이터가 말하는 K리그2 2026, 17팀 편. 국문판만 있다(영문 주소도 국문판을 연다).
// 자체 완결형 HTML: /public/data-kleague2-2026.ko.html (원본: 리그전체/2026/season_report/k2_v2/K리그2_2026_시즌리포트_17팀.html)
export default async function KLeague2SeasonPage() {
  const src = "/data-kleague2-2026.ko.html";

  return (
    <div style={{ background: "var(--stage)", paddingTop: 62, minHeight: "100vh" }}>
      <iframe
        src={src}
        title="데이터가 말하는 K리그2 2026, 17팀 편"
        style={{ width: "100%", height: "calc(100vh - 62px)", border: "none", display: "block" }}
      />
    </div>
  );
}
