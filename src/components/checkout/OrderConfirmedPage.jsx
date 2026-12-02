import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { m } from "framer-motion";
import Image from "@/components/common/Image";
import Link from "@/components/common/Link";
import { site } from "@/data/site";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion/primitives";
import { Slide, Tap, Words } from "@/components/motion/playful";
import { Float } from "@/components/motion/Float";

const STORE_KEY = "kalqy:last-order";
const pop = { type: "spring", stiffness: 260, damping: 11 };

/** Remembers the paid order so the confirmation page survives a refresh. */
export function saveOrder(order) {
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(order));
  } catch {
    /* storage unavailable: the router state still carries the order */
  }
}

function readOrder() {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
  } catch {
    return null;
  }
}

const steps = [
  { n: "✓", title: "Ordered", text: "Done. You got the early bird price.", tone: "green" },
  { n: "2", title: "We confirm on WhatsApp", text: "Our team checks your details and answers any questions.", tone: "gold" },
  { n: "3", title: "Your kit is dispatched", text: "We share delivery updates with you on WhatsApp.", tone: "blue" },
  { n: "4", title: "Delivered with instructions", text: "Your kit arrives with simple instructions to start playing.", tone: "pink" },
];

const confetti = [
  ["#ffd45a", 416, 70, 6, 13, -65], ["#ff4fa3", 1083, 264, 10, 10, -49], ["#3b5bff", 1176, 81, 11, 25, -34],
  ["#2bb673", 78, 238, 12, 26, -42], ["#ff7a1a", 177, 171, 13, 29, -83], ["#8c6bff", 831, 317, 12, 25, -82],
  ["#ffd45a", 1205, 117, 9, 9, -14], ["#ff4fa3", 425, 331, 8, 8, -50], ["#3b5bff", 84, 89, 12, 26, -50],
  ["#2bb673", 278, 326, 10, 10, -5], ["#ff7a1a", 957, 326, 9, 9, -46], ["#8c6bff", 408, 127, 7, 7, -38],
  ["#ffd45a", 884, 75, 9, 19, -82], ["#ff4fa3", 915, 221, 10, 21, -46], ["#3b5bff", 1353, 134, 10, 22, -64],
  ["#2bb673", 505, 114, 8, 18, -35], ["#ff7a1a", 160, 293, 12, 27, -7], ["#8c6bff", 112, 356, 9, 9, -20],
  ["#ffd45a", 658, 211, 11, 11, -12], ["#ff4fa3", 1282, 305, 13, 29, -82], ["#3b5bff", 15, 88, 12, 12, -7],
  ["#2bb673", 333, 263, 6, 13, -44], ["#ff7a1a", 1270, 78, 11, 11, -34], ["#8c6bff", 705, 8, 13, 13, -82],
  ["#ffd45a", 30, 321, 11, 24, -17], ["#ff4fa3", 978, 91, 14, 30, -20], ["#3b5bff", 75, 270, 8, 17, -63],
  ["#2bb673", 47, 28, 12, 12, -83], ["#ff7a1a", 1286, 6, 7, 16, -79], ["#8c6bff", 1374, 267, 13, 28, -38],
  ["#ffd45a", 1270, 141, 8, 18, -21], ["#ff4fa3", 805, 119, 9, 20, -56], ["#3b5bff", 1044, 149, 12, 12, -18],
  ["#2bb673", 929, 39, 13, 13, -45], ["#8c6bff", 1362, 171, 10, 23, -17], ["#ffd45a", 954, 180, 10, 10, -51],
  ["#ff4fa3", 522, 270, 10, 22, -2], ["#3b5bff", 292, 257, 8, 18, -26], ["#2bb673", 618, 20, 8, 17, -70],
];

export function OrderConfirmedPage() {
  const { state } = useLocation();
  // Dev-only escape hatch so the design can be previewed without paying: /order-confirmed?preview
  const preview = import.meta.env.DEV && new URLSearchParams(window.location.search).has("preview");
  const order = state?.order ?? readOrder() ?? (preview ? { paymentId: "pay_PREVIEW0000000", amount: 4999 } : null);

  useEffect(() => {
    // Same hook the home and kit pages use: switches the shared header and footer to their tablet / mobile layouts.
    document.body.classList.add("home-tablet", "kt-page");
    return () => document.body.classList.remove("home-tablet", "kt-page");
  }, []);

  if (!order) return <Navigate to="/checkout" replace />;

  const shareText = encodeURIComponent(`KALQY Learning Kit: ₹20,000 bundle at the early bird price of ₹4,999. ${window.location.origin}/kit`);

  return (
    <div className="oc">
      <section className="oc-hero" aria-labelledby="oc-title">
        <div className="oc-hero__bg" aria-hidden="true">
          {/* The confetti drops in from above with a spin, then drifts (CSS) so the page stays alive without being noisy. */}
          {confetti.map(([c, x, y, w, h, r], i) => (
            <m.i
              key={i}
              style={{ left: x, top: y, width: w, height: h, background: c }}
              initial={{ opacity: 0, y: -170, scale: 0.3, rotate: r - 240 }}
              animate={{ opacity: 0.85, y: 0, scale: 1, rotate: r }}
              transition={{ type: "spring", stiffness: 70, damping: 11, delay: 0.2 + (i % 13) * 0.05 }}
            />
          ))}
        </div>

        <div className="oc-hero__in">
          <Stagger className="oc-msg" gap={0.1} delay={0.1}>
            <m.span
              className="oc-badge"
              aria-hidden="true"
              variants={{
                hidden: { scale: 0, opacity: 0 },
                show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 190, damping: 9 } },
              }}
            >
              <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                <m.path
                  d="M9 22.5l8 8L33 12.5"
                  stroke="#fff"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.5, delay: 0.35, ease: "easeOut" } } }}
                />
              </svg>
            </m.span>
            <Words as="h1" id="oc-title" delay={0.3}>
              Your KALQY kit is ordered!
            </Words>
            <StaggerItem as="p" className="oc-lead">
              You got the ₹20,000 bundle at the early bird price of ₹4,999. We’ve sent your order details to WhatsApp and email.
            </StaggerItem>
            <Stagger className="oc-meta" gap={0.08} delay={0.2}>
              <StaggerItem as="span" y={10}>Payment ID {order.paymentId}</StaggerItem>
              <StaggerItem as="span" y={10}>Paid ₹{order.amount.toLocaleString("en-IN")}</StaggerItem>
            </Stagger>
            <StaggerItem className="oc-actions">
              <Tap>
                <Link href="/for-parents" className="oc-btn oc-btn--primary">
                  Download the Parent App <i aria-hidden="true">↗</i>
                </Link>
              </Tap>
              <Tap>
                <Link href="/" className="oc-btn oc-btn--ghost">
                  Back to home
                </Link>
              </Tap>
            </StaggerItem>
          </Stagger>

          <div className="oc-visual" aria-hidden="true">
            <m.div
              className="oc-receipt"
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0, y: 50, rotate: -5 },
                show: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 90, damping: 14, delay: 0.35, staggerChildren: 0.1, delayChildren: 0.75 } },
              }}
            >
              <StaggerItem className="oc-receipt__item" y={10}>
                <Image src="/images/kit/play-kit.png" alt="" width={76} height={60} />
                <div>
                  <b>KALQY Learning Kit</b>
                  <small>Early bird · worth ₹20,000</small>
                </div>
              </StaggerItem>
              <StaggerItem as="hr" y={0} />
              <StaggerItem as="p" y={10}>
                <span>Early bird price</span>
                <b>₹4,999</b>
              </StaggerItem>
              <StaggerItem as="p" y={10}>
                <span>Paid</span>
                <b className="is-green">
                  ₹<CountUp to={order.amount} duration={1.2} />
                </b>
              </StaggerItem>
              <StaggerItem as="hr" y={0} />
              <StaggerItem as="p" className="oc-receipt__status" y={10}>
                <span>Status</span>
                <m.b variants={{ hidden: { scale: 0.5, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { ...pop, delay: 0.15 } } }}>
                  Confirmed ✓
                </m.b>
              </StaggerItem>
            </m.div>
            <m.img
              className="oc-visual__mascot oc-wave"
              src="/images/order/kalqy-cheering.png"
              alt=""
              width={150}
              height={267}
              initial={{ opacity: 0, x: 90, y: 50, scale: 0.7 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 9, delay: 0.95 }}
            />
          </div>
        </div>
      </section>

      <section className="oc-next" aria-labelledby="oc-next-title">
        <div className="oc-wrap">
          <Words as="h2" id="oc-next-title">
            From order to playing
          </Words>
          <Stagger as="ol" className="oc-steps" gap={0.14}>
            {steps.map((s) => (
              <StaggerItem as="li" key={s.title} className={`oc-step oc-step--${s.tone}`} y={32} whileHover={{ y: -6 }}>
                <m.span
                  className="oc-step__n"
                  aria-hidden="true"
                  variants={{ hidden: { scale: 0, rotate: -30 }, show: { scale: 1, rotate: 0, transition: { ...pop, delay: 0.1 } } }}
                >
                  {s.n}
                </m.span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="oc-wait" aria-label="While you wait">
        <div className="oc-wrap oc-wait__grid">
          <Slide as="article" from="left" className="oc-card oc-card--app" distance={48}>
            <div className="oc-card__copy">
              <h2>Get the Parent App ready</h2>
              <p>Set up the app now so you can see your child’s progress from the very first session.</p>
              <Tap>
                <Link href="/for-parents" className="oc-pill">
                  Download Now <i aria-hidden="true">→</i>
                </Link>
              </Tap>
            </div>
            <Float className="oc-card__lion" src="/images/order/app-lion.webp" width={152} height={220} delay={0.2} from={{ x: 40, y: 30 }} bob={2} />
          </Slide>
          <Slide as="article" from="right" className="oc-card oc-card--games" distance={48} delay={0.1}>
            <div className="oc-card__copy">
              <h2>Meet the KALQY games</h2>
              <p>See the characters and topics your child will play with.</p>
              <Tap>
                <Link href="/games" className="oc-pill">
                  Explore games <i aria-hidden="true">→</i>
                </Link>
              </Tap>
            </div>
            <Float className="oc-card__g oc-card__g--1" src="/images/order/game-1.webp" width={150} height={150} delay={0.15} bob={1} />
            <Float className="oc-card__g oc-card__g--2" src="/images/order/game-2.webp" width={150} height={150} delay={0.35} bob={3} />
            <Float className="oc-card__g oc-card__g--3" src="/images/order/game-3.webp" width={120} height={120} delay={0.55} bob={2} />
          </Slide>
        </div>
      </section>

      <section className="oc-share">
        <div className="oc-wrap">
          <Reveal className="oc-share__box" y={36}>
            <div>
              <h2>Know a parent who’d love this?</h2>
              <p>Share the early bird offer before it ends.</p>
            </div>
            <Tap>
              <a className="oc-wa" href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer">
                Share on WhatsApp
              </a>
            </Tap>
          </Reveal>
          <Reveal as="p" className="oc-help" y={14} delay={0.15}>
            Questions about your order? <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
