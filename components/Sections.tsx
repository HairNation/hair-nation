// Page sections shared by the home page and the inner pages.
import type { CSSProperties } from "react";
import { bookingUrl, instagramUrl } from "@/lib/site";
import CompareSlider from "./CompareSlider";
import { Arrow, Calendar, Check, Hairpiece, Instagram, Layers, Person, Scissors, Shield } from "./Icons";
import Reviews from "./Reviews";

const reasons = [
  { Icon: Person, title: "100% Natural Appearance", text: "Matched to your density, colour and style." },
  { Icon: Layers, title: "Premium Quality Hair Systems", text: "Fine bases and soft, natural-looking hair." },
  { Icon: Scissors, title: "Expert Installation", text: "Fitted, cut and blended with your own hair." },
  { Icon: Shield, title: "Aftercare & Support", text: "Guidance to keep your look fresh." },
];

const results = [
  "Crown and top coverage",
  "Top and crown restoration",
  "Front hairline restoration",
  "Full top with a greying blend",
  "Receding hairline and temples",
  "Short textured style",
];

const systems = [
  { file: "system-mono-base", title: "Durable Base", text: "Dense, natural-fall hair", size: "big" },
  { file: "system-natural-brown", title: "Colour Matched", text: "Shades that blend with your own", size: "" },
  { file: "system-lace-base", title: "Breathable Lace", text: "Light and airy on the scalp", size: "" },
  { file: "system-skin-hairline", title: "Skin Hairline", text: "A fine, discreet edge", size: "" },
  { file: "system-styled", title: "Ready to Style", text: "Cut it the way you like", size: "" },
];

const features = [
  { Icon: Layers, title: "Natural Hairline", text: "Seamless & undetectable" },
  { Icon: Scissors, title: "Breathable & Comfortable", text: "Lightweight for daily use" },
  { Icon: Shield, title: "Durable & Long-Lasting", text: "Premium quality materials" },
];

const steps = [
  { Icon: Calendar, title: "Consultation", text: "Understand your hair goal and choose the right solution.", image: "system-front-hairline" },
  { Icon: Hairpiece, title: "Customization", text: "A hair system designed for your look, comfort and lifestyle.", image: "system-lace-base" },
  { Icon: Person, title: "Application", text: "Expert fitting for a natural and seamless appearance.", image: "application" },
];

const benefits = [
  "Instant visible transformation",
  "Natural, realistic look",
  "No surgery or medication",
  "Comfortable & lightweight",
  "Customize as per your style",
  "Boosts confidence & personality",
];

const external = { target: "_blank", rel: "noopener noreferrer" };
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function WhyUs({ flat = false }: { flat?: boolean }) {
  return (
    <section className={flat ? "container why flat" : "container why"} aria-label="Why choose Hair Nation">
      {reasons.map(({ Icon, title, text }, i) => (
        <article key={title} data-reveal style={delay(i * 90)}>
          <span className="icon-chip">
            <Icon size={26} />
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </section>
  );
}

export function Results({ heading = true }: { heading?: boolean }) {
  return (
    <section id="results" className="container section">
      {heading && (
        <header className="heading" data-reveal>
          <span className="eyebrow">Transformations</span>
          <h2>Real Results, Real Confidence</h2>
          <p>Drag the slider on any photo to see the difference for yourself.</p>
        </header>
      )}
      <div className="results">
        {results.map((label, i) => (
          <figure key={label} className="pair" data-reveal={["left", "up", "right"][i % 3]} style={delay((i % 3) * 110)}>
            <CompareSlider
              before={`/images/c${i + 1}-before.webp`}
              after={`/images/c${i + 1}-after.webp`}
              label={label}
            />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function HairSystems() {
  return (
    <section id="services" className="band">
      <div className="container">
        <header className="heading" data-reveal>
          <span className="eyebrow">Our Services</span>
          <h2>Our Hair Systems</h2>
          <p>Chosen around your scalp, your lifestyle and the style you want.</p>
        </header>
        <div className="systems">
          {systems.map(({ file, title, text, size }, i) => (
            <figure key={file} className={size} data-reveal="zoom" style={delay(i * 90)}>
              <img src={`/images/${file}.webp`} alt={`${title}: ${text}`} loading="lazy" />
              <figcaption>
                <strong>{title}</strong>
                <span>{text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="features" data-reveal>
          {features.map(({ Icon, title, text }) => (
            <li key={title}>
              <span className="icon-chip">
                <Icon size={24} />
              </span>
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="container section">
      <header className="heading" data-reveal>
        <span className="eyebrow">The Process</span>
        <h2>How It Works</h2>
      </header>
      <ol className="steps">
        {steps.map(({ Icon, title, text, image }, i) => (
          <li key={title} data-reveal={["left", "zoom", "right"][i]} style={delay(i * 130)}>
            <div className="step-photo">
              <img src={`/images/${image}.webp`} alt="" loading="lazy" />
              <span>0{i + 1}</span>
            </div>
            <div className="step-body">
              <span className="icon-chip">
                <Icon size={24} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="band">
      <div className="container benefits">
        <div className="benefits-media" data-reveal="left">
          <img src="/images/r5-after.webp" alt="Smiling man running a hand through his hair" loading="lazy" />
          <span className="float-badge one">
            <Check size={22} />
            <span>
              <strong>No surgery</strong>No medication
            </span>
          </span>
        </div>
        <div data-reveal="right" style={delay(120)}>
          <span className="eyebrow">Why It Works</span>
          <h2>
            Benefits of Our <em>Hair Systems</em>
          </h2>
          <ul>
            {benefits.map((item) => (
              <li key={item}>
                <Check size={22} /> {item}
              </li>
            ))}
          </ul>
          <a className="btn" href={bookingUrl} {...external}>
            Talk to an Expert <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="container section">
      <header className="heading" data-reveal>
        <span className="eyebrow">Testimonials</span>
        <h2>What Our Clients Say</h2>
      </header>
      <Reviews />
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta">
      <div className="container" data-reveal="zoom">
        <h2>Ready for Your Hair Transformation?</h2>
        <p>Book a free consultation today and get expert advice for your perfect look.</p>
        <div className="hero-actions">
          <a className="btn btn-light" href={bookingUrl} {...external}>
            <Calendar size={20} /> Book a Free Consultation
          </a>
          <a className="btn btn-ghost" href={instagramUrl} {...external}>
            <Instagram size={20} /> See Our Work
          </a>
        </div>
      </div>
    </section>
  );
}
