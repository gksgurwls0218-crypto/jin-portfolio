import type { Metadata } from "next";
import KpiIndex, { type IndexItem } from "@/components/kpi/KpiIndex";
import { isLocale, type Locale } from "@/lib/i18n";
import { METHODS } from "@/lib/methods";
import { thumbSrc } from "@/lib/thumbs";

const HEAD: Record<Locale, { eyebrow: string; title: string; accent: string; intro: string; backLabel: string; meta: Metadata }> = {
  en: {
    eyebrow: "03 / New Approach to the Game",
    title: "Problems on the pitch,",
    accent: "and how I solve them",
    intro:
      "Methods, not metrics. Each one starts from a problem in a match and ends with what the players agree to do. One idea runs through all of them: make the opponent choose, then play the opposite.",
    backLabel: "Advanced Data & KPI Lab",
    meta: { title: "New Approach to the Game | Jin", description: "Tactical methods: a problem in the match, the sequence that solves it, and what the players agree to do." },
  },
  ko: {
    eyebrow: "03 / 새로운 방법론",
    title: "경기의 문제를",
    accent: "푸는 방법",
    intro:
      "지표가 아니라 방법이다. 경기에서 만나는 문제에서 시작해 선수들이 무엇을 약속할지로 끝난다. 모두를 꿰뚫는 생각은 하나다. 상대에게 선택을 강요하고, 우리는 그 반대를 한다.",
    backLabel: "Advanced Data & KPI 랩",
    meta: { title: "새로운 방법론 | Jin", description: "경기에서 만나는 문제, 그것을 푸는 순서, 선수들이 약속할 것을 담은 전술 방법론." },
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return HEAD[isLocale(locale) ? locale : "en"].meta;
}

export default async function MethodsIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const h = HEAD[locale];
  const items: IndexItem[] = METHODS.map((m, i) => ({
    href: m.href,
    title: m.name[locale],
    sub: m.problem[locale],
    short: m.short[locale],
    tags: [...m.tags[locale]],
    thumb: thumbSrc(m.thumb, locale),
    ghost: String(i + 1).padStart(2, "0"),
  }));
  return <KpiIndex eyebrow={h.eyebrow} title={h.title} accent={h.accent} intro={h.intro} items={items} backHref="/kpi-lab" backLabel={h.backLabel} />;
}
