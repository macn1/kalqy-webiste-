import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import Image from "@/components/common/Image";
import Link from "@/components/common/Link";
import { site } from "@/data/site";
import { CountUp, Stagger, StaggerItem } from "@/components/motion/primitives";
import { Pop, Words } from "@/components/motion/playful";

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

const pop = { type: "spring", stiffness: 260, damping: 11 };

export function KitHero() {
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const current = gallery[active];

  return (
    <section className="kt-hero" aria-labelledby="kt-title">
      <div className="kt-hero__inner">
        <m.nav
          className="kt-crumbs"
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Shop</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">KALQY Learning Kit</span>
        </m.nav>

        <div className="kt-hero__grid">
          <div className="kt-gallery">
            <m.div
              className="kt-stage"
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.1 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active}
                  className="kt-stage__scene"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.3 }}
                >
                  {active === 0 ? (
                    <>
                      <m.span
                        className="kt-stage__halo"
                        aria-hidden="true"
                        animate={{ scale: [1, 1.08, 1], opacity: [0.9, 1, 0.9] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <Pop className="kt-stage__layer kt-stage__layer--kit" float={9} dur={6} from={{ y: 50 }} scale0={0.88} delay={0.3}>
                        <Image className="kt-stage__kit" src={current.src} alt={current.alt} width={560} height={400} priority />
                      </Pop>
                      <Pop
                        className="kt-stage__layer kt-stage__layer--mascot"
                        from={{ x: 70, y: 60 }}
                        scale0={0.6}
                        delay={0.65}
                        idle={{ rotate: [-2.5, 2.5, -2.5], y: [0, -6, 0] }}
                        dur={4.5}
                        wiggle
                      >
                        <Image className="kt-stage__mascot" src="/images/kit/kalqy-3d.png" alt="" width={150} height={267} />
                      </Pop>
                    </>
                  ) : (
                    <Image className="kt-stage__photo" src={current.src} alt={current.alt} />
                  )}
                </m.div>
              </AnimatePresence>

              <Pop as="span" className="kt-chip kt-chip--yellow kt-stage__chip" from={{ x: -30 }} scale0={0.8} delay={0.5}>
                <i aria-hidden="true" />
                EARLY BIRD OFFER
              </Pop>
              <m.span
                className="kt-sticker"
                aria-label="Worth ₹20,000"
                initial={{ opacity: 0, scale: 0.2, rotate: -40 }}
                animate={{ opacity: 1, scale: 1, rotate: [8, 11, 8] }}
                transition={{
                  opacity: { duration: 0.3, delay: 0.9 },
                  scale: { type: "spring", stiffness: 180, damping: 9, delay: 0.9 },
                  rotate: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
                }}
              >
                <small>WORTH</small>
                <b>₹20,000</b>
              </m.span>
            </m.div>

            <Stagger as="ul" className="kt-thumbs" aria-label="Product images" gap={0.07} delay={0.5}>
              {gallery.map((g, i) => (
                <StaggerItem as="li" key={g.id} y={16}>
                  <m.button
                    type="button"
                    className={`kt-thumb${i === active ? " is-on" : ""}`}
                    aria-label={`Show image ${i + 1}`}
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    whileHover={{ y: -5, scale: 1.04 }}
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  >
                    <Image src={g.src} alt="" className={i === 0 ? "is-contain" : ""} />
                  </m.button>
                </StaggerItem>
              ))}
            </Stagger>

            <m.div
              className="kt-box"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.7 }}
            >
              <p className="kt-eyebrow">WHAT’S IN THE ₹20,000 BUNDLE</p>
              <Stagger as="ul" className="kt-checks" gap={0.1} delay={0.9}>
                {checklist.map((t) => (
                  <StaggerItem as="li" key={t} y={10}>
                    <m.span aria-hidden="true" variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: pop } }}>
                      ✓
                    </m.span>
                    {t}
                  </StaggerItem>
                ))}
              </Stagger>
            </m.div>
          </div>

          <Stagger className="kt-buy" gap={0.08} delay={0.25}>
            <Words as="h1" id="kt-title" delay={0.2}>
              The KALQY Learning Kit
            </Words>
            <StaggerItem as="p" className="kt-buy__lead">
              Everything your child needs to learn by moving: hands-on toys, movement games and the Parent App, all in one
              box.
            </StaggerItem>

            <StaggerItem className="kt-proof">
              <span className="kt-proof__faces" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <Pop
                    key={n}
                    as="span"
                    scale0={0.3}
                    from={{ x: -14 }}
                    delay={0.7 + n * 0.08}
                    style={{ display: "block", marginRight: n === 4 ? 0 : -10 }}
                  >
                    <Image src={`/images/kit/char-${n}.png`} alt="" width={34} height={34} style={{ marginRight: 0 }} />
                  </Pop>
                ))}
              </span>
              <p>Loved by educators and families at DIDAC, Asia’s largest edtech expo</p>
            </StaggerItem>

            <StaggerItem className="kt-price">
              <div className="kt-price__label">
                <span className="kt-chip kt-chip--yellow">EARLY BIRD</span>
                <span>The ₹20,000 bundle, for early buyers only</span>
              </div>
              <p className="kt-price__row">
                <s>₹20,000</s>
                <m.strong
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 10, delay: 0.8 }}
                  style={{ display: "inline-block", transformOrigin: "left center" }}
                >
                  ₹<CountUp to={4999} duration={1.4} />
                </m.strong>
              </p>
              <p className="kt-price__save">You save over ₹15,000 with the early bird offer · Inclusive of all taxes</p>
            </StaggerItem>

            <StaggerItem className="kt-timer" role="timer" aria-label="Early bird offer ends in 2 days 14 hours 36 minutes">
              <span className="kt-timer__label">Early bird ends in</span>
              {[
                ["02", "DAYS"],
                ["14", "HRS"],
                ["36", "MIN"],
              ].map(([n, u], i) => (
                <Pop as="span" className="kt-timer__box" key={u} scale0={0.5} from={{ y: 14 }} delay={0.9 + i * 0.12}>
                  <b>{n}</b>
                  <small>{u}</small>
                </Pop>
              ))}
            </StaggerItem>

            <StaggerItem className="kt-qty-row">
              <div className="kt-qty" role="group" aria-label="Quantity">
                <m.button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() => setQty((q) => q - 1)}
                  whileTap={{ scale: 0.8 }}
                >
                  −
                </m.button>
                <m.output
                  key={qty}
                  aria-live="polite"
                  initial={{ scale: 1.6, opacity: 0.3 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 14 }}
                >
                  {qty}
                </m.output>
                <m.button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={qty >= 10}
                  onClick={() => setQty((q) => q + 1)}
                  whileTap={{ scale: 0.8 }}
                >
                  +
                </m.button>
              </div>
              <Link href="/schools" className="kt-link">
                Buying for a school or centre? See school pricing →
              </Link>
            </StaggerItem>

            <StaggerItem>
              <m.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 380, damping: 20 }}>
                <Link href="/checkout" className="kt-cta">
                  <span>Get my kit for ₹4,999</span>
                  <i aria-hidden="true">→</i>
                </Link>
              </m.div>
            </StaggerItem>

            <StaggerItem as="a" className="kt-wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <i aria-hidden="true" />
              Have a question? Chat with us on WhatsApp
            </StaggerItem>

            <Stagger as="ul" className="kt-trust" gap={0.08} delay={0.1}>
              {trust.map(([icon, label]) => (
                <StaggerItem as="li" key={label} y={12}>
                  <span aria-hidden="true">{icon}</span>
                  {label}
                </StaggerItem>
              ))}
            </Stagger>

            <StaggerItem as="p" className="kt-urgency">
              <i aria-hidden="true" />
              Early bird price is for a limited time. Once it ends, the bundle returns to ₹20,000.
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
