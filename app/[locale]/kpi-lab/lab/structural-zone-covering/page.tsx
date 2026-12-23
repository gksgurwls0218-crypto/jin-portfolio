import { permanentRedirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

// Moved to New Approach to the Game on 2026-12-23: it is a method, not a metric.
// Kept so links already shared keep working.
export default async function StructuralZoneCoveringMoved({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  permanentRedirect(`/${isLocale(locale) ? locale : "en"}/kpi-lab/methods/structural-zone-covering`);
}
