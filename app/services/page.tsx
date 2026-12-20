import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { Benefits, Cta, HairSystems, HowItWorks } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services | Hair Nation, Dahisar West, Mumbai",
  description: "Non-surgical hair replacement: custom hair systems, fitting, styling, maintenance and care.",
};

export default function Services() {
  return (
    <PageShell>
      <PageHero eyebrow="Services" title="Our" highlight="Services">
        Hair replacement without surgery: a system matched to you, fitted and styled by experts, with care afterwards.
      </PageHero>
      <HairSystems />
      <HowItWorks />
      <Benefits />
      <Cta />
    </PageShell>
  );
}
