import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { Cta, Results, Testimonials } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Results | Hair Nation, Dahisar West, Mumbai",
  description: "Before and after photos of non-surgical hair systems. Drag to compare.",
};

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
