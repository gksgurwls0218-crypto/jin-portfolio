import { permanentRedirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

// Now under New Approach to the Game (Lab from 2026-10-25, moved 2026-12-23). Kept so links already shared
// (LinkedIn, the /approach essay) keep working.
export default async function StructuralZoneCoveringMoved({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  permanentRedirect(`/${isLocale(locale) ? locale : "en"}/kpi-lab/methods/structural-zone-covering`);
}
