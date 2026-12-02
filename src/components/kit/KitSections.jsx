import Link from "@/components/common/Link";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import Image from "@/components/common/Image";
import { site } from "@/data/site";
import { CountUp, GrowBar, Reveal, Stagger, StaggerItem } from "@/components/motion/primitives";
import { Slide, Tap, Words } from "@/components/motion/playful";
import { Float } from "@/components/motion/Float";

const lift = { y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } };
const pop = { type: "spring", stiffness: 260, damping: 11 };

function Head({ id, title, children, center }) {
  return (
    <Reveal as="header" className={`kt-head${center ? " kt-head--center" : ""}`}>
      <Words as="h2" id={id}>
        {title}
      </Words>
      {children}
    </Reveal>
  );
}

/* ---------- What's inside (bento) ---------- */
export function KitInside() {
  return (
    <section className="kt-sec kt-inside" aria-labelledby="kt-inside-title">
      <div className="kt-wrap">
        <Head id="kt-inside-title" title="Four things your child gets, worth ₹20,000">
          <p>Hands-on toys, screen games that respond to every move, and an app that shows you how your child is growing.</p>
        </Head>

        <Stagger className="kt-bento" gap={0.12}>
          <StaggerItem as="article" className="kt-card kt-card--toy" y={34} whileHover={lift}>
            <div className="kt-card__copy">
              <span className="kt-chip kt-chip--white"><i aria-hidden="true" />01 · HANDS-ON</span>
              <h3>Kinesthetic toy kit</h3>
              <p>Physical brain-development toys that turn learning into something children can hold, stack and move.</p>
            </div>
            <Image className="kt-card__kit kt-float kt-float--2" src="/images/kit/play-kit.png" alt="" width={380} height={280} />
            <Float className="kt-card__lion" src="/images/kit/lion.png" width={150} height={170} delay={0.2} from={{ x: 30, y: 20 }} />
          </StaggerItem>

          <StaggerItem as="article" className="kt-card kt-card--app" y={34} whileHover={lift}>
            <div className="kt-card__copy">
              <span className="kt-chip kt-chip--white"><i aria-hidden="true" />02 · FOR YOU</span>
              <h3>KALQY Parent App</h3>
              <p>See your child’s progress, skills and milestones after every session.</p>
            </div>
            <div className="kt-phone" aria-hidden="true">
              <div className="kt-phone__screen">
                <b>Aarav’s progress</b>
                <div className="kt-phone__score">
                  <small>Session score</small>
                  <strong>
                    <CountUp to={86} duration={1.4} /> / 100
                  </strong>
                </div>
                {[
                  ["Movement", 64, "#2bb673"],
                  ["Memory", 53, "#ffb31f"],
                  ["Balance", 58, "#ff4fa3"],
                ].map(([n, w, c], i) => (
                  <div className="kt-bar" key={n}>
                    <span>{n}</span>
                    <i>
                      <GrowBar as="em" delay={0.5 + i * 0.15} style={{ width: `${w}%`, background: c }} />
                    </i>
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>

          <StaggerItem as="article" className="kt-card kt-card--games" y={34} whileHover={lift}>
            <div className="kt-card__copy">
              <span className="kt-chip kt-chip--white"><i aria-hidden="true" />03 · ON SCREEN</span>
              <h3>KALQY movement games</h3>
              <p>English, science, colours and more. Children answer by jumping, reaching and balancing.</p>
            </div>
            <Float className="kt-card__g kt-card__g--1" src="/images/kit/game-char-1.png" width={150} height={150} delay={0.1} bob={1} />
            <Float className="kt-card__g kt-card__g--2" src="/images/kit/game-char-2.png" width={140} height={140} delay={0.3} bob={2} />
            <Float className="kt-card__g kt-card__g--3" src="/images/kit/game-char-3.png" width={150} height={150} delay={0.5} bob={3} />
          </StaggerItem>

          <StaggerItem as="article" className="kt-card kt-card--setup" y={34} whileHover={lift}>
            <div className="kt-card__copy">
              <span className="kt-chip kt-chip--white"><i aria-hidden="true" />04 · EASY START</span>
              <h3>Easy setup instructions</h3>
              <p>
                Simple step-by-step instructions show you how to get the games running on your computer, so your child can
                start playing on day one.
              </p>
            </div>
            <Image className="kt-card__photo" src="/images/kit/thumb-5.png" alt="" width={230} height={210} />
          </StaggerItem>
        </Stagger>

        <Reveal className="kt-value" y={30}>
          <p className="kt-value__text">
            <span>Total bundle value</span>
            <s>₹20,000</s>
            <i aria-hidden="true">→</i>
            <strong>Early bird ₹4,999</strong>
          </p>
          <Tap>
            <Link href="/checkout" className="kt-value__btn">
              Claim early bird price <i aria-hidden="true">→</i>
            </Link>
          </Tap>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- How your order works ---------- */
const orderSteps = [
  { n: 1, tag: "TODAY", title: "Order at ₹4,999", text: "Get the full ₹20,000 bundle at the early bird price.", tone: "gold" },
  { n: 2, tag: "NEXT", title: "We confirm on WhatsApp", text: "Our team calls or messages you to confirm your details and answer questions.", tone: "green" },
  { n: 3, tag: "SHIPPING", title: "Your kit is dispatched", text: "We share delivery updates with you on WhatsApp.", tone: "blue" },
  { n: 4, tag: "DELIVERY", title: "Delivered with instructions", text: "Your kit arrives with simple instructions to get the games running.", tone: "pink" },
];

export function KitOrder() {
  return (
    <section className="kt-sec kt-order" aria-labelledby="kt-order-title">
      <div className="kt-wrap">
        <Head id="kt-order-title" title="How your early bird order works" center>
          <p>Order today at the early bird price. Your kit arrives with everything you need to get started.</p>
        </Head>
        <Stagger as="ol" className="kt-steps" gap={0.14}>
          {orderSteps.map((s) => (
            <StaggerItem as="li" className={`kt-step kt-step--${s.tone}`} key={s.n} y={32} whileHover={{ y: -6 }}>
              <div className="kt-step__top">
                <m.span
                  className="kt-step__n"
                  variants={{ hidden: { scale: 0, rotate: -30 }, show: { scale: 1, rotate: 0, transition: { ...pop, delay: 0.1 } } }}
                >
                  {s.n}
                </m.span>
                <span className="kt-step__tag">{s.tag}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal as="p" className="kt-note" y={16}>
          <span aria-hidden="true">💬</span>
          Questions before you order? Our team answers on WhatsApp.
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Up and playing ---------- */
const playSteps = [
  { n: "01", img: "thumb-5", title: "Open KALQY on your computer", text: "Install the games on your Windows PC or Mac by following the simple instructions." },
  { n: "02", img: "thumb-4", title: "Step back from the screen", text: "Your child stands a few steps back so the camera can see every move." },
  { n: "03", img: "thumb-2", title: "Move to learn", text: "Jumps, reaches and balances become answers. Progress lands in the Parent App." },
];
const needs = ["A computer", "Windows or Mac", "Room to move", "The KALQY Learning Kit"];

export function KitPlaying() {
  return (
    <section className="kt-sec kt-playing" aria-labelledby="kt-play-title">
      <div className="kt-wrap">
        <Head id="kt-play-title" title="Up and playing in three steps" />
        <Stagger as="ul" className="kt-play" gap={0.15}>
          {playSteps.map((s) => (
            <StaggerItem as="li" className="kt-play__card" key={s.n} y={36} whileHover={{ y: -8 }}>
              <Image src={`/images/kit/${s.img}.png`} alt="" width={380} height={230} />
              <div>
                <p className="kt-play__n">STEP {s.n}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="kt-needs" y={20}>
          <b>All you need:</b>
          <Stagger as="ul" gap={0.08} delay={0.15}>
            {needs.map((n) => (
              <StaggerItem as="li" key={n} y={10}>
                <m.span aria-hidden="true" variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: pop } }}>
                  ✓
                </m.span>
                {n}
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Why the kit ---------- */
const compare = [
  ["Children learn by moving their whole body", "✓", "—", "—"],
  ["Hands-on physical toys", "✓", "—", "✓"],
  ["Progress shown in a parent app", "✓", "Some", "—"],
  ["Works on your own Windows PC or Mac", "✓", "✓", "—"],
];

export function KitWhy() {
  return (
    <section className="kt-sec kt-why" aria-labelledby="kt-why-title">
      <div className="kt-wrap">
        <Head id="kt-why-title" title="More than an app. More than toys." center>
          <p>The KALQY Learning Kit brings both together, so children learn with their whole body.</p>
        </Head>
        <Reveal className="kt-table-wrap" y={28}>
          <table className="kt-table">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Feature</span></th>
                <th scope="col" className="is-kit"><span className="kt-chip kt-chip--blue"><i aria-hidden="true" />KALQY LEARNING KIT</span></th>
                <th scope="col">Learning apps</th>
                <th scope="col">Toys only</th>
              </tr>
            </thead>
            <Stagger as="tbody" gap={0.12} delay={0.1}>
              {compare.map(([label, ...marks]) => (
                <StaggerItem as="tr" key={label} y={14}>
                  <th scope="row">{label}</th>
                  {marks.map((mk, i) => (
                    <td key={i} className={i === 0 ? "is-kit" : ""}>
                      <m.span
                        className={`kt-mark${mk === "✓" ? " is-yes" : mk === "—" ? " is-no" : " is-some"}`}
                        variants={{ hidden: { scale: 0.4, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { ...pop, delay: 0.1 + i * 0.07 } } }}
                      >
                        <span aria-hidden="true">{mk}</span>
                        <span className="sr-only">{mk === "✓" ? "Yes" : mk === "—" ? "No" : "Partly"}</span>
                      </m.span>
                    </td>
                  ))}
                </StaggerItem>
              ))}
            </Stagger>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FAQs ----------
   Questions are from the Figma screenshot. Only the first answer is in the design; the others are written
   from facts shown elsewhere on this page / in docs/product-facts.md and should be confirmed by the team. */
const faqs = [
  {
    q: "What does the early bird offer include?",
    a: "The full ₹20,000 KALQY bundle (toy kit, movement games, Parent App and setup instructions) for just ₹4,999.",
  },
  {
    q: "How long does the early bird price last?",
    a: "The early bird price is for a limited time. Once it ends, the bundle returns to ₹20,000.",
  },
  {
    q: "When will my kit arrive?",
    a: "After you order, our team confirms your details on WhatsApp, dispatches your kit and shares delivery updates with you there.",
  },
  {
    q: "What do I need to play?",
    a: "A computer (Windows PC or Mac), room to move, and the KALQY Learning Kit. Simple step-by-step instructions help you get the games running.",
  },
  {
    q: "What age is KALQY made for?",
    a: "KALQY is made for children aged 3 to 5.",
  },
  {
    q: "Is the Parent App included?",
    a: "Yes. The KALQY Parent App is part of the bundle, so you can see your child’s progress, skills and milestones after every session.",
  },
];

export function KitFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="kt-sec kt-faq" aria-labelledby="kt-faq-title">
      <div className="kt-wrap kt-faq__grid">
        <Slide from="left" className="kt-faq__left">
          <Words as="h2" id="kt-faq-title">
            Before you order
          </Words>
          <p>Still unsure? Our team answers every question on WhatsApp.</p>
          <Tap>
            <a className="kt-faq__wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <i aria-hidden="true" />
              Chat with our team
            </a>
          </Tap>
          <Float className="kt-faq__char" src="/images/kit/lion.png" width={180} height={200} delay={0.3} from={{ x: -30, y: 30 }} />
        </Slide>
        <Stagger as="ul" className="kt-faq__list" gap={0.08}>
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <StaggerItem as="li" className={`kt-q${on ? " is-open" : ""}`} key={f.q} y={18}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`kt-a-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    <span>{f.q}</span>
                    <m.i aria-hidden="true" animate={{ rotate: on ? 180 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
                      {on ? "−" : "+"}
                    </m.i>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on ? (
                    <m.div
                      key="a"
                      id={`kt-a-${i}`}
                      className="kt-faq__a"
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 0.8, 0.2, 1] }}
                    >
                      <p>{f.a}</p>
                    </m.div>
                  ) : null}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- Closing banner ---------- */
export function KitFinal() {
  return (
    <section className="kt-sec kt-final" aria-labelledby="kt-final-title">
      <div className="kt-wrap">
        <Reveal className="kt-banner" y={40}>
          <div className="kt-banner__copy">
            <Words as="h2" id="kt-final-title">
              Get the ₹20,000 bundle for just ₹4,999
            </Words>
            <p>Order today and save over ₹15,000. Easy setup instructions are included.</p>
            <Tap>
              <Link href="/checkout" className="kt-banner__btn">
                Get my kit for ₹4,999 <i aria-hidden="true">→</i>
              </Link>
            </Tap>
          </div>
          <m.span
            className="kt-banner__sun"
            aria-hidden="true"
            animate={{ scale: [1, 1.1, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <Image className="kt-banner__kit kt-float kt-float--2" src="/images/kit/play-kit.png" alt="" width={280} height={200} />
          <Float className="kt-banner__boy" src="/images/kit/kalqy-pointing.png" width={240} height={360} delay={0.3} from={{ x: 50, y: 30 }} bob={3} />
        </Reveal>
      </div>
    </section>
  );
}
