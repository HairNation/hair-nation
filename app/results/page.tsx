import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { Cta, Results, Testimonials } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/results",
  "Hair Patch Before & After Results | Hair Nation, Mumbai",
  "Before and after photos of non-surgical hair systems: crown, hairline and full top coverage. Drag to compare, then book a free consultation in Mumbai.",
);

export default function ResultsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Transformations" title="Real" highlight="Results">
        Drag the slider on any photo to see the difference for yourself.
      </PageHero>
      <Results heading={false} />
      <Testimonials />
      <Cta />
    </PageShell>
  );
}
