import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";

const META: Record<Locale, Metadata> = {
  en: {
    title: "The Jump Pass — New Approach to the Game | Jin",
    description: "A way out of a man-to-man high press: skip a line, force the centre-back to choose, then play the opposite. With animated pitch diagrams.",
  },
  ko: {
    title: "점프 패스 — 새로운 방법론 | Jin",
    description: "맨마킹 전방 압박을 벗어나는 방법. 한 줄을 건너뛰고, 센터백에게 선택을 강요하고, 그 반대를 한다. 움직이는 피치 도식과 함께.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return META[isLocale(locale) ? locale : "en"];
}

// Self-contained animated HTML document: /public/jump-pass(.ko).html.
// Source and generator: outputs/jumppass_draft/jumppass_src.zip in the analysis project.
export default async function JumpPassPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const src = locale === "ko" ? "/jump-pass.ko.html" : "/jump-pass.html";

  return (
    <div style={{ background: "var(--stage)", paddingTop: 62, minHeight: "100vh" }}>
      <iframe
        src={src}
        title={locale === "ko" ? "점프 패스" : "The Jump Pass"}
        style={{ width: "100%", height: "calc(100vh - 62px)", border: "none", display: "block" }}
      />
    </div>
  );
}
