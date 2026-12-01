import { useState } from "react";
import Image from "@/components/common/Image";
import Link from "@/components/common/Link";
import { LeadButton } from "@/components/lead/LeadButton";
import { site } from "@/data/site";

const gallery = [
  { id: "kit", src: "/images/kit/play-kit.png", alt: "The KALQY Play Kit box" },
  { id: "t2", src: "/images/kit/thumb-2.png", alt: "A child playing a KALQY movement game" },
  { id: "t3", src: "/images/kit/thumb-3.png", alt: "Children using the KALQY kit together" },
  { id: "t4", src: "/images/kit/thumb-4.png", alt: "A child stepping back from the screen to play" },
  { id: "t5", src: "/images/kit/thumb-5.png", alt: "Setting up KALQY on a computer" },
];

const checklist = [
  "Kinesthetic toy kit",
  "KALQY movement games",
  "KALQY Parent App",
  "Easy setup with step-by-step instructions",
];

const trust = [
  ["🔒", "Secure checkout"],
  ["📘", "Step-by-step setup guide"],
  ["↺", "WhatsApp support"],
];

export function KitHero() {
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const current = gallery[active];

  return (
    <section className="kt-hero" aria-labelledby="kt-title">
      <div className="kt-hero__inner">
        <nav className="kt-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Shop</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">KALQY Learning Kit</span>
        </nav>

        <div className="kt-hero__grid">
          <div className="kt-gallery">
            <div className="kt-stage">
              {active === 0 ? (
                <>
                  <span className="kt-stage__halo" aria-hidden="true" />
                  <Image className="kt-stage__kit" src={current.src} alt={current.alt} width={560} height={400} priority />
                  <Image className="kt-stage__mascot" src="/images/kit/kalqy-3d.png" alt="" width={150} height={267} />
                </>
              ) : (
                <Image className="kt-stage__photo" src={current.src} alt={current.alt} />
              )}
              <span className="kt-chip kt-chip--yellow kt-stage__chip">
                <i aria-hidden="true" />
                EARLY BIRD OFFER
              </span>
              <span className="kt-sticker" aria-label="Worth ₹20,000">
                <small>WORTH</small>
                <b>₹20,000</b>
              </span>
            </div>

            <ul className="kt-thumbs" aria-label="Product images">
              {gallery.map((g, i) => (
                <li key={g.id}>
                  <button
                    type="button"
                    className={`kt-thumb${i === active ? " is-on" : ""}`}
                    aria-label={`Show image ${i + 1}`}
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                  >
                    <Image src={g.src} alt="" className={i === 0 ? "is-contain" : ""} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="kt-box">
              <p className="kt-eyebrow">WHAT’S IN THE ₹20,000 BUNDLE</p>
              <ul className="kt-checks">
                {checklist.map((t) => (
                  <li key={t}>
                    <span aria-hidden="true">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="kt-buy">
            <h1 id="kt-title">The KALQY Learning Kit</h1>
            <p className="kt-buy__lead">
              Everything your child needs to learn by moving: hands-on toys, movement games and the Parent App, all in one
              box.
            </p>

            <div className="kt-proof">
              <span className="kt-proof__faces" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <Image key={n} src={`/images/kit/char-${n}.png`} alt="" width={34} height={34} />
                ))}
              </span>
              <p>Loved by educators and families at DIDAC, Asia’s largest edtech expo</p>
            </div>

            <div className="kt-price">
              <div className="kt-price__label">
                <span className="kt-chip kt-chip--yellow">EARLY BIRD</span>
                <span>The ₹20,000 bundle, for early buyers only</span>
              </div>
              <p className="kt-price__row">
                <s>₹20,000</s>
                <strong>₹4,999</strong>
              </p>
              <p className="kt-price__save">You save over ₹15,000 with the early bird offer · Inclusive of all taxes</p>
            </div>

            <div className="kt-qty-row">
              <div className="kt-qty" role="group" aria-label="Quantity">
                <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => q - 1)}>
                  −
                </button>
                <output aria-live="polite">{qty}</output>
                <button type="button" aria-label="Increase quantity" disabled={qty >= 10} onClick={() => setQty((q) => q + 1)}>
                  +
                </button>
              </div>
              <Link href="/schools" className="kt-link">
                Buying for a school or centre? See school pricing →
              </Link>
            </div>

            <LeadButton className="kt-cta">
              <span>Get my kit for ₹4,999</span>
              <i aria-hidden="true">→</i>
            </LeadButton>

            <a className="kt-wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <i aria-hidden="true" />
              Have a question? Chat with us on WhatsApp
            </a>

            <ul className="kt-trust">
              {trust.map(([icon, label]) => (
                <li key={label}>
                  <span aria-hidden="true">{icon}</span>
                  {label}
                </li>
              ))}
            </ul>

            <p className="kt-urgency">
              <i aria-hidden="true" />
              Early bird price is for a limited time. Once it ends, the bundle returns to ₹20,000.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
