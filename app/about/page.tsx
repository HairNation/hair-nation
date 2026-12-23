import type { Metadata } from "next";
import { Check, Instagram, Phone, Pin, WhatsApp } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { delay, HowItWorks, WhyUs } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";
import { bookingUrl, callUrl, instagramUrl, mapUrl, site } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/about",
  "About Hair Nation | Hair Systems in Dahisar West, Mumbai",
  `Hair Nation fits non-surgical hair systems in ${site.location}. See how it works and get answers to common questions. WhatsApp or call ${site.phoneDisplay}.`,
);

const concerns = [
  { image: "c1-before", title: "Thinning Crown", text: "Hair getting see-through on top and at the back of the head." },
  { image: "c3-before", title: "Receding Hairline", text: "A front line that keeps moving back, or deeper temples." },
  { image: "c4-before", title: "Baldness on Top", text: "Full coverage over the top, blended into the hair you have at the sides." },
  { image: "c2-before", title: "Patchy Coverage", text: "Uneven areas that a haircut or styling can no longer hide." },
];

const promises = [
  "A consultation before you decide anything",
  "Colour and density matched to your own hair",
  "Cut and styled to suit your face",
  "No surgery and no medication",
  "Guidance on cleaning and daily care",
  "Help with refitting and maintenance",
];

const questions = [
  [
    "Is this a hair transplant?",
    "No. A hair system is a fine base with hair on it, fitted over the area where hair is thin or missing. There is no surgery.",
  ],
  [
    "Is a hair system the same as a hair patch?",
    "Yes. Hair patch is the everyday name for a hair system: hair on a fine base that covers the area where your own hair is thin.",
  ],
  [
    "Will it look natural?",
    "The system is matched to your colour, density and style, then cut together with your own hair so that the two blend.",
  ],
  [
    "Do I need to take any medicine?",
    "No. A hair system does not need medication.",
  ],
  [
    "How do I look after it?",
    "We show you how to clean and care for it after the fitting, and you can come back to us for maintenance.",
  ],
  [
    "How do I book a consultation?",
    `Send us a message on WhatsApp or call ${site.phoneDisplay}. You can also visit the shop in ${site.location}.`,
  ],
];

const external = { target: "_blank", rel: "noopener noreferrer" };

/** WhatsApp and Instagram buttons, used twice on this page. */
function SocialButtons({ outline = "btn-ghost" }: { outline?: string }) {
  return (
    <>
      <a className="btn btn-whatsapp" href={bookingUrl} {...external}>
        <WhatsApp size={20} /> WhatsApp Us
      </a>
      <a className={`btn ${outline}`} href={instagramUrl} {...external}>
        <Instagram size={20} /> @{site.instagramHandle}
      </a>
    </>
  );
}

export default function About() {
  return (
    <PageShell>
      <PageHero eyebrow="About Us" title="About" highlight="Hair Nation">
        Non-surgical hair systems, matched and fitted for a natural look.
      </PageHero>

      <section className="container section benefits">
        <div className="benefits-media" data-reveal="left">
          <img src="/images/application.webp" alt="A hair system being fitted" />
        </div>
        <div data-reveal="right">
          <span className="eyebrow">Who We Are</span>
          <h2>
            Your Hair, <em>Your Confidence</em>
          </h2>
          <p className="about-text">
            Hair Nation helps people with thinning hair or baldness get a fuller head of hair without surgery or
            medication. Every hair system is matched to your colour, density and style, then fitted and cut so that it
            blends with your own hair.
          </p>
          <p className="about-text">
            Hair loss affects how you feel as much as how you look. Our aim is a result that feels like your own hair,
            so you can stop thinking about it and get on with your day.
          </p>
          <p className="about-text">
            It starts with a consultation. We understand what you want, help you choose the right system, and guide you
            on looking after it once it is fitted.
          </p>
          <p className="about-text">
            <Pin size={18} /> {site.contactName}, {site.address}
          </p>
          <div className="hero-actions">
            <SocialButtons outline="btn-outline" />
          </div>
        </div>
      </section>

      <WhyUs flat />

      <section className="band">
        <div className="container">
          <header className="heading" data-reveal>
            <span className="eyebrow">Who It Helps</span>
            <h2>Hair Concerns We Work With</h2>
            <p>If any of these sound familiar, a hair system can help.</p>
          </header>
          <div className="concerns">
            {concerns.map(({ image, title, text }, i) => (
              <article key={title} data-reveal={i < 2 ? "left" : "right"} style={delay(i * 90)}>
                <img src={`/images/${image}.webp`} alt="" loading="lazy" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="band">
        <div className="container about-columns">
          <div data-reveal="left">
            <span className="eyebrow">What To Expect</span>
            <h2>
              When You Come to <em>Us</em>
            </h2>
            <ul className="promises">
              {promises.map((item) => (
                <li key={item}>
                  <Check size={22} /> {item}
                </li>
              ))}
            </ul>
            <div className="hero-actions">
              <a className="btn" href={callUrl}>
                <Phone size={20} /> Call {site.phoneDisplay}
              </a>
              <a className="btn btn-outline" href={mapUrl} {...external}>
                <Pin size={20} /> Get Directions
              </a>
            </div>
          </div>
          <div data-reveal="right" style={delay(120)}>
            <span className="eyebrow">FAQ</span>
            <h2>
              Common <em>Questions</em>
            </h2>
            <div className="faq">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container" data-reveal="zoom">
          <h2>Connect With Us</h2>
          <p>Message us on WhatsApp for a free consultation, or see our latest work on Instagram.</p>
          <div className="hero-actions">
            <SocialButtons />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
