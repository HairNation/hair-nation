import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { Benefits, Cta, HairSystems, HowItWorks } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/services",
  "Hair Patch & Hair System Services in Mumbai | Hair Nation",
  "Custom hair systems (hair patches) in Dahisar West, Mumbai: matched to your hair, fitted and styled without surgery, with maintenance and care afterwards.",
);

export default function Services() {
  return (
    <PageShell>
      <PageHero eyebrow="Services" title="Our" highlight="Services">
        Hair replacement without surgery in {site.location}: a hair system, or hair patch, matched to you, fitted and styled
        by experts, with care afterwards.
      </PageHero>
      <HairSystems />
      <HowItWorks />
      <Benefits />
      <Cta />
    </PageShell>
  );
}
