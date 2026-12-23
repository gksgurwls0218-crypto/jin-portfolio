import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { METHODS, methodId } from "@/lib/methods";

const SHEETS = METHODS.filter((m) => m.sheet);
const find = (id: string) => SHEETS.find((m) => methodId(m) === id);

export function generateStaticParams() {
  return SHEETS.map((m) => ({ id: methodId(m) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string; locale: string }> }): Promise<Metadata> {
  const { id, locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const m = find(id);
  if (!m) return {};
  return { title: `${m.name[locale]} — ${locale === "ko" ? "새로운 방법론" : "New Approach to the Game"} | Jin`, description: m.short[locale] };
}

// One-screen method pages: /public/methods/<id>(.ko).html, self-contained.
// Source and generator: outputs/jumppass_draft/methods_src.tgz in the analysis project.
export default async function MethodSheetPage({ params }: { params: Promise<{ id: string; locale: string }> }) {
  const { id, locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const m = find(id);
  if (!m) notFound();

  return (
    <div style={{ background: "var(--stage)", paddingTop: 62, minHeight: "100vh" }}>
      <iframe
        src={`/methods/${id}${locale === "ko" ? ".ko" : ""}.html`}
        title={m.name[locale]}
        style={{ width: "100%", height: "calc(100vh - 62px)", border: "none", display: "block" }}
      />
    </div>
  );
}
