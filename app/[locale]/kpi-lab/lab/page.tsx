import KpiIndex, { type IndexItem } from "@/components/kpi/KpiIndex";
import { LAB, STATUS_BADGE } from "@/lib/kpiMetrics";
import { LAB_KO, LAB_TYPE_KO, STATUS_LABEL_KO } from "@/lib/kpiContent.ko";
import { isLocale, type Locale } from "@/lib/i18n";
import { thumbSrc } from "@/lib/thumbs";

const thumbOf = (key: string, locale: Locale) => thumbSrc(key, locale);
const labThumb = (id: string, locale: Locale) => thumbSrc(`lab-${id}`, locale);

const HEAD: Record<Locale, { eyebrow: string; title: string; accent: string; intro: string; backLabel: string }> = {
  en: {
    eyebrow: "03 / Data & KPI Lab",
    title: "A lab where new metrics",
    accent: "and tools begin",
    intro:
      "These are not certified KPIs, and not finished products. Some are metrics born to measure Variation Theory; some are tools I want on the touchline, researched and written up before they are built. Revolutionary thoughts sometimes originate from unusual creativity, and creativity is still on its way to establishing a new thing. Each card says how far it has actually got. Newest first — the date is when it was added, or when its write-up last changed.",
    backLabel: "Advanced Data & KPI Lab",
  },
  ko: {
    eyebrow: "03 / 데이터 & KPI 랩",
    title: "새로운 지표와 도구가 태어나는",
    accent: "실험실",
    intro:
      "공인된 KPI도, 완성된 제품도 아니다. 변이 이론을 측정하려고 정해진 길에서 벗어나 태어난 지표가 있고, 현장에서 쓰고 싶어 만들기 전에 먼저 조사해 적어둔 도구가 있다. 남다른 창의성에서 나온 생각들이며 아직 정립해가는 길 위에 있다. 각 카드에 지금 어디까지 왔는지를 적었다. 최신순으로 나열했고, 날짜는 추가된 날 또는 서술이 마지막으로 바뀐 날이다.",
    backLabel: "Advanced Data & KPI 랩",
  },
};

/** The one Lab entry that outgrew a single card and has its own page.
 *  Its copy lives in lib/jwcContent.ts; only the index-card fields are here. */
const JWC = {
  href: "/kpi-lab/jwc",
  code: "JWC",
  type: "Combination" as const,
  status: "draft" as const,
  added: "2026-08-15",
  updated: "2026-08-15",
  basedOn: ["WAR", "xT", "VAEP", "PSxG"],
  // Card title, not the page headline — the grid reads as a list of metric
  // names, so this stays a name here and a question on the page itself.
  name: { en: "Win Contribution (JWC)", ko: "승리 기여도 (JWC)" },
  short: {
    en: "Baseball has WAR. Football does not. Building one that does not simply reward whoever scored.",
    ko: "야구에는 WAR가 있고 축구에는 없다. 득점한 사람만 보상하지 않는 승리 기여도를 만든다.",
  },
};

/** Self-contained research pages (the HTML lives in /public): Structural Zone
 *  Covering and the Signature Move series — self-contained research reports with their own
 *  pages (the HTML lives in /public). Listed here, in the Lab, because they are
 *  research in progress rather than finished tactical terms. */
const SERIES = [
  {
    href: "/kpi-lab/lab/setpiece-kleague",
    code: "SP-1",
    type: "Research",
    status: "draft" as const,
    added: "2026-12-19",
    updated: "2026-12-19",
    basedOn: ["FIFA WC2026 PTA", "UEFA EURO 2024", "Set-piece chain", "K League events"],
    name: { en: "Set Pieces from the Ground Up", ko: "세트피스, 처음부터" },
    short: {
      en: "World set-piece trends against six K League seasons (2,794 matches). Set-piece share stays at 18–19%, nearer the World Cup than the Premier League; only goal kicks have changed fast (GK share of short goal kicks 100% → 49%). Long throws make shots but rarely reach the goal area (7%).",
      ko: "세계 세트피스 흐름과 K리그 6시즌(2,794경기)을 비교한다. 세트피스 골 비중은 18~19%로 프리미어리그보다 월드컵에 가깝고, 빠르게 바뀐 건 골킥뿐이다(짧은 골킥을 GK가 찬 비율 100% → 49%). 롱스로인은 슈팅은 만들지만 골 에어리어 도착은 7%다.",
    },
  },
  {
    href: "/kpi-lab/lab/longball-possession",
    code: "LB-1",
    type: "Theory-derived",
    status: "draft" as const,
    added: "2026-12-07",
    updated: "2026-12-08",
    basedOn: ["FIFA Pass · Lofted", "Opta possession", "Second ball", "K League events"],
    name: { en: "Long Ball Possession Retention", ko: "롱볼 소유 유지율" },
    short: {
      en: "Score a long ball as a win, draw or loss in the second-ball fight, not by the first contact. On 32,006 K League long balls: accuracy 38.5% → win rate 53.1% (draw 6.4%), and the goalkeepers' gap to forwards nearly closes.",
      ko: "롱볼을 첫 접촉이 아니라 세컨볼 싸움의 승·무·패로 채점한다. K리그 롱볼 32,006건에서 정확도 38.5% → 승률 53.1%(무 6.4%), 골키퍼와 공격수의 격차는 거의 사라진다.",
    },
  },
  {
    href: "/kpi-lab/lab/structural-zone-covering",
    code: "SZC",
    type: "Theory-derived",
    status: "draft" as const,
    added: "2026-10-23",
    updated: "2026-10-23",
    basedOn: ["Man-marking press", "Switch denial", "Return · Relay", "Non-contact injury"],
    name: { en: "Structural Zone Covering", ko: "구조적 존 커버링" },
    short: {
      en: "The space a man-marking press leaves behind is filled by the side without the ball, as a structure — so the opponent never gets the switch. A defending principle, with animated pitch diagrams.",
      ko: "맨마킹 압박이 비운 자리를 공이 없는 쪽이 구조로 메운다. 상대에게 반대 전환을 허락하지 않는 수비 원리 — 움직이는 피치 도식과 함께.",
    },
  },
  {
    href: "/kpi-lab/lab/signature-move-1",
    code: "SM-1",
    type: "Research",
    status: "draft" as const,
    added: "2026-09-21",
    updated: "2026-09-21",
    basedOn: ["Brault 2012", "van den Tillaar 2020", "Nigg 2017", "Selinger 2015"],
    name: { en: "What Comes Out Under Pressure", ko: "급할 때 나오는 것" },
    short: {
      en: "Escaping a press is a time-budget problem. Count the time the attacker pays himself and the break-even point drops from 0.367 s to 0.20 s — which shows where standardised coaching has to stop.",
      ko: "압박을 벗기는 일은 시간 예산 문제다. 공격수 본인이 치르는 시간까지 세면 손익분기점이 0.367초에서 0.20초로 내려오고, 육성에서 획일화가 멈춰야 할 지점이 드러난다.",
    },
  },
  {
    href: "/kpi-lab/lab/signature-move-2",
    code: "SM-2",
    type: "Research",
    status: "draft" as const,
    added: "2026-09-21",
    updated: "2026-09-21",
    basedOn: ["FIFA PMSR", "K League events", "Permutation test", "Horst 2020"],
    name: { en: "Several Kinds of Football in One Match", ko: "한 경기 안의 여러 축구" },
    short: {
      en: "The press moved back, one player works in two shapes, blocks are mixed within a match and their height moves 20 m+. Multiplied contexts cannot be filled with more techniques.",
      ko: "사람이 붙는 자리가 뒤로 왔고, 한 선수가 두 형태에서 일하고, 한 경기 안에 블록이 섞이고 그 높이가 20m 넘게 움직인다. 늘어난 맥락은 기술의 개수로 메울 수 없다.",
    },
  },
];

/** Tool/system entries that live as their own standalone pages, like JWC.
 *  They are not metrics, so they carry a Tool/System type and their own status. */
const TOOLS = [
  {
    href: "/kpi-lab/simulator",
    code: "SIM",
    type: "System",
    status: "concept" as const,
    added: "2026-09-08",
    updated: "2026-09-08",
    basedOn: ["Event data", "Split-half reliability", "LEM", "Plan adherence"],
    name: { en: "A tool that evaluates the plan (Simulator)", ko: "계획을 평가하는 도구 (시뮬레이터)" },
    short: {
      en: "Four measurements on 48 matches fixed the buildable scope: not predicting what a substitution will do, but scoring whether the declared plan was carried out.",
      ko: "48경기 측정 4종이 구현 범위를 확정했다. 교체의 결과를 예측하는 것이 아니라, 선언한 계획이 실행됐는지를 채점하는 것.",
    },
  },
  {
    href: "/kpi-lab/hovi",
    code: "HOVI",
    type: "System",
    status: "concept" as const,
    added: "2026-08-28",
    updated: "2026-08-28",
    basedOn: ["IFAB Law 4.4", "EPTS", "Semantic layer", "LLM routing"],
    name: { en: "The AI sitting next to the manager (HOVI)", ko: "감독 옆에 앉은 AI (HOVI)" },
    short: {
      en: "I wanted the Iron Man scene. The rules turned out to be already open — and most of the judgements I wanted to hand the AI were not the AI's to make.",
      ko: "아이언맨의 그 장면을 원했다. 규정은 이미 열려 있었고, 내가 AI에게 시키려던 판단은 대부분 AI가 할 일이 아니었다.",
    },
  },
  {
    href: "/kpi-lab/dualview",
    code: "Dual-View",
    type: "Tool",
    status: "draft" as const,
    added: "2026-08-27",
    updated: "2026-08-28",
    basedOn: ["Multi-anchor sync", "In-play detection", "STT", "Tactical tagging"],
    name: { en: "The manager speaks during the match (Dual-View)", ko: "감독은 경기 중에 말한다 (Dual-View)" },
    short: {
      en: "Hearing one line from the touchline and cutting the moment that just passed, from two angles. Six stages built, one verified — 8 ms sync error.",
      ko: "사이드라인에서 나온 한 마디를 듣고 방금 지나간 장면을 두 각도로 자른다. 6단계 구현, 1단계 검증 — 동기화 오차 8ms.",
    },
  },
];

function dateNote(locale: Locale, added: string, updated: string): string {
  if (locale === "ko") return updated === added ? `${added} 추가` : `${updated} 갱신`;
  return updated === added ? `Added ${added}` : `Updated ${updated}`;
}

export default async function LabIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const h = HEAD[locale];

  const jwcBadge = STATUS_BADGE[JWC.status];
  const rows: (IndexItem & { added: string; updated: string })[] = [
    {
      href: JWC.href,
      title: JWC.name[locale],
      sub: locale === "ko" ? `${JWC.code} · ${LAB_TYPE_KO[JWC.type] ?? JWC.type}` : `${JWC.code} · ${JWC.type}`,
      short: JWC.short[locale],
      badge: locale === "ko" ? { ...jwcBadge, label: STATUS_LABEL_KO[JWC.status] ?? jwcBadge.label } : jwcBadge,
      tags: JWC.basedOn,
      meta: dateNote(locale, JWC.added, JWC.updated),
      status: JWC.status,
      thumb: thumbOf("lab-jwc", locale),
      ghost: JWC.code,
      added: JWC.added,
      updated: JWC.updated,
    },
    ...[...SERIES, ...TOOLS].map((t) => {
      const badge = STATUS_BADGE[t.status];
      return {
        href: t.href,
        title: t.name[locale],
        sub: locale === "ko" ? `${t.code} · ${LAB_TYPE_KO[t.type] ?? t.type}` : `${t.code} · ${t.type}`,
        short: t.short[locale],
        badge: locale === "ko" ? { ...badge, label: STATUS_LABEL_KO[t.status] ?? badge.label } : badge,
        tags: t.basedOn,
        meta: dateNote(locale, t.added, t.updated),
        status: t.status,
        thumb: thumbOf(`lab-${t.href.split("/").pop()}`, locale),
        ghost: t.code,
        added: t.added,
        updated: t.updated,
      };
    }),
    ...LAB.map((k) => {
      const badge = STATUS_BADGE[k.status];
      return {
        href: `/kpi-lab/lab/${k.id}`,
        title: locale === "ko" ? LAB_KO[k.id]?.name ?? k.name : k.name,
        sub: locale === "ko" ? `${k.code} · ${LAB_TYPE_KO[k.type] ?? k.type}` : `${k.code} · ${k.type}`,
        short: locale === "ko" ? LAB_KO[k.id]?.short ?? k.short : k.short,
        badge: locale === "ko" ? { ...badge, label: STATUS_LABEL_KO[k.status] ?? badge.label } : badge,
        tags: k.basedOn,
        meta: dateNote(locale, k.added, k.updated),
        status: k.status,
        thumb: labThumb(k.id, locale),
        ghost: k.code,
        added: k.added,
        updated: k.updated,
      };
    }),
  ];

  // Newest first. Ties fall back to the date added, then to the order in
  // kpiMetrics.ts — which is the order the ideas were written down.
  const items: IndexItem[] = rows
    .map((r, i) => ({ r, i }))
    .sort((a, b) =>
      b.r.updated.localeCompare(a.r.updated) ||
      b.r.added.localeCompare(a.r.added) ||
      a.i - b.i
    )
    .map(({ r }) => r);

  return <KpiIndex eyebrow={h.eyebrow} title={h.title} accent={h.accent} intro={h.intro} items={items} backHref="/kpi-lab" backLabel={h.backLabel} />;
}
