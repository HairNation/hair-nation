import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import type { Metadata } from "next";
import BusinessData from "@/components/BusinessData";
import CompareSlider from "@/components/CompareSlider";
import { Arrow, Check, Scissors, Shield } from "@/components/Icons";
import PageShell from "@/components/PageShell";
import { Benefits, Cta, HairSystems, HowItWorks, Results, Testimonials, WhyUs } from "@/components/Sections";
import Videos from "@/components/Videos";
import { pageMeta } from "@/lib/seo";
import { bookingUrl, reels } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/",
  "Non-Surgical Hair Replacement in Mumbai | Hair Nation",
  "Hair systems (hair patches) matched, fitted and styled for a natural look, without surgery. Hair Nation, Dahisar West, Mumbai. Book a free consultation.",
);

const external = { target: "_blank", rel: "noopener noreferrer" };

/**
 * Any .mp4 or .webm in public/videos is shown, autoplaying, in the Instagram section.
 * Files named after a reel follow the order of `reels`, and a file added twice shows once.
 */
function localVideos() {
  if (!existsSync("public/videos")) return [];
  const position = (file: string) => {
    const i = reels.findIndex((url) => file.includes(url.split("/").at(-2)!));
    return i === -1 ? reels.length : i;
  };
  const seen = new Set<string>();
  return readdirSync("public/videos")
    .filter((file) => /\.(mp4|webm)$/i.test(file))
    .sort((a, b) => position(a) - position(b) || a.localeCompare(b, "en", { numeric: true }))
    .filter((file) => {
      const hash = createHash("sha1").update(readFileSync(`public/videos/${file}`)).digest("hex");
      if (seen.has(hash)) return false;
      seen.add(hash);
      return true;
    })
    .map((file) => `/videos/${encodeURIComponent(file)}`);
}

export default function Home() {
  return (
    <PageShell>
      <BusinessData />
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Non-Surgical Hair Replacement in Mumbai</span>
            <h1>
              Transform Your Look with a Natural <em>Fuller Hair</em>
            </h1>
            <p>
              Custom hair systems, also called hair patches, fitted and styled by experts in Dahisar West. No
              surgery, no medication, just a look that feels like you again.
            </p>
            <div className="hero-actions">
              <a className="btn" href={bookingUrl} {...external}>
                Book a Free Consultation <Arrow />
              </a>
              <a className="btn btn-ghost" href="#results">
                See Real Results
              </a>
            </div>
            <ul className="hero-ticks">
              {["No surgery", "Custom matched", "Aftercare support"].map((item) => (
                <li key={item}>
                  <Check size={18} /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-visual">
            <CompareSlider before="/images/hero-before.webp" after="/images/hero-after.webp" label="Transformation" auto />
            <span className="float-badge one">
              <Shield size={22} />
              <span>
                <strong>Natural look</strong>Undetectable hairline
              </span>
            </span>
            <span className="float-badge two">
              <Scissors size={22} />
              <span>
                <strong>Expert fitting</strong>Cut to your style
              </span>
            </span>
            <p className="drag-hint">Drag to compare</p>
          </div>
        </div>
      </section>

      <WhyUs />
      <Results />
      <HairSystems />

      <section id="videos" className="videos">
        <Videos videos={localVideos()} />
      </section>

      <HowItWorks />
      <Benefits />
      <Testimonials />
      <Cta />
    </PageShell>
  );
}
