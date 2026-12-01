import { useState } from "react";
import Image from "@/components/common/Image";
import { LeadButton } from "@/components/lead/LeadButton";
import { site } from "@/data/site";

/* ---------- What's inside (bento) ---------- */
export function KitInside() {
  return (
    <section className="kt-sec kt-inside" aria-labelledby="kt-inside-title">
      <div className="kt-wrap">
        <header className="kt-head">
          <h2 id="kt-inside-title">Four things your child gets, worth ₹20,000</h2>
          <p>Hands-on toys, screen games that respond to every move, and an app that shows you how your child is growing.</p>
        </header>

        <div className="kt-bento">
          <article className="kt-card kt-card--toy">
            <div className="kt-card__copy">
              <span className="kt-chip kt-chip--white"><i aria-hidden="true" />01 · HANDS-ON</span>
              <h3>Kinesthetic toy kit</h3>
              <p>Physical brain-development toys that turn learning into something children can hold, stack and move.</p>
            </div>
            <Image className="kt-card__kit" src="/images/kit/play-kit.png" alt="" width={380} height={280} />
            <Image className="kt-card__lion" src="/images/kit/lion.png" alt="" width={150} height={170} />
          </article>

          <article className="kt-card kt-card--app">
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
                  <strong>86 / 100</strong>
                </div>
                {[
                  ["Movement", 64, "#2bb673"],
                  ["Memory", 53, "#ffb31f"],
                  ["Balance", 58, "#ff4fa3"],
                ].map(([n, w, c]) => (
                  <div className="kt-bar" key={n}>
                    <span>{n}</span>
                    <i><em style={{ width: `${w}%`, background: c }} /></i>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="kt-card kt-card--games">
            <div className="kt-card__copy">
              <span className="kt-chip kt-chip--white"><i aria-hidden="true" />03 · ON SCREEN</span>
              <h3>KALQY movement games</h3>
              <p>English, science, colours and more. Children answer by jumping, reaching and balancing.</p>
            </div>
            <Image className="kt-card__g kt-card__g--1" src="/images/kit/game-char-1.png" alt="" width={150} height={150} />
            <Image className="kt-card__g kt-card__g--2" src="/images/kit/game-char-2.png" alt="" width={140} height={140} />
            <Image className="kt-card__g kt-card__g--3" src="/images/kit/game-char-3.png" alt="" width={150} height={150} />
          </article>

          <article className="kt-card kt-card--setup">
            <div className="kt-card__copy">
              <span className="kt-chip kt-chip--white"><i aria-hidden="true" />04 · EASY START</span>
              <h3>Easy setup instructions</h3>
              <p>
                Simple step-by-step instructions show you how to get the games running on your computer, so your child can
                start playing on day one.
              </p>
            </div>
            <Image className="kt-card__photo" src="/images/kit/thumb-5.png" alt="" width={230} height={210} />
          </article>
        </div>

        <div className="kt-value">
          <p className="kt-value__text">
            <span>Total bundle value</span>
            <s>₹20,000</s>
            <i aria-hidden="true">→</i>
            <strong>Early bird ₹4,999</strong>
          </p>
          <LeadButton className="kt-value__btn">
            Claim early bird price <i aria-hidden="true">→</i>
          </LeadButton>
        </div>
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
        <header className="kt-head kt-head--center">
          <h2 id="kt-order-title">How your early bird order works</h2>
          <p>Order today at the early bird price. Your kit arrives with everything you need to get started.</p>
        </header>
        <ol className="kt-steps">
          {orderSteps.map((s) => (
            <li className={`kt-step kt-step--${s.tone}`} key={s.n}>
              <div className="kt-step__top">
                <span className="kt-step__n">{s.n}</span>
                <span className="kt-step__tag">{s.tag}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="kt-note">
          <span aria-hidden="true">💬</span>
          Questions before you order? Our team answers on WhatsApp.
        </p>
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
        <header className="kt-head">
          <h2 id="kt-play-title">Up and playing in three steps</h2>
        </header>
        <ul className="kt-play">
          {playSteps.map((s) => (
            <li className="kt-play__card" key={s.n}>
              <Image src={`/images/kit/${s.img}.png`} alt="" width={380} height={230} />
              <div>
                <p className="kt-play__n">STEP {s.n}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="kt-needs">
          <b>All you need:</b>
          <ul>
            {needs.map((n) => (
              <li key={n}>
                <span aria-hidden="true">✓</span>
                {n}
              </li>
            ))}
          </ul>
        </div>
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
        <header className="kt-head kt-head--center">
          <h2 id="kt-why-title">More than an app. More than toys.</h2>
          <p>The KALQY Learning Kit brings both together, so children learn with their whole body.</p>
        </header>
        <div className="kt-table-wrap">
          <table className="kt-table">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Feature</span></th>
                <th scope="col" className="is-kit"><span className="kt-chip kt-chip--blue"><i aria-hidden="true" />KALQY LEARNING KIT</span></th>
                <th scope="col">Learning apps</th>
                <th scope="col">Toys only</th>
              </tr>
            </thead>
            <tbody>
              {compare.map(([label, ...marks]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {marks.map((m, i) => (
                    <td key={i} className={i === 0 ? "is-kit" : ""}>
                      <span className={`kt-mark${m === "✓" ? " is-yes" : m === "—" ? " is-no" : " is-some"}`}>
                        <span aria-hidden="true">{m}</span>
                        <span className="sr-only">{m === "✓" ? "Yes" : m === "—" ? "No" : "Partly"}</span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
        <div className="kt-faq__left">
          <h2 id="kt-faq-title">Before you order</h2>
          <p>Still unsure? Our team answers every question on WhatsApp.</p>
          <a className="kt-faq__wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <i aria-hidden="true" />
            Chat with our team
          </a>
          <Image className="kt-faq__char" src="/images/kit/lion.png" alt="" width={180} height={200} />
        </div>
        <ul className="kt-faq__list">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <li className={`kt-q${on ? " is-open" : ""}`} key={f.q}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`kt-a-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    <span>{f.q}</span>
                    <i aria-hidden="true">{on ? "−" : "+"}</i>
                  </button>
                </h3>
                <p id={`kt-a-${i}`} hidden={!on}>
                  {f.a}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Closing banner ---------- */
export function KitFinal() {
  return (
    <section className="kt-sec kt-final" aria-labelledby="kt-final-title">
      <div className="kt-wrap">
        <div className="kt-banner">
          <div className="kt-banner__copy">
            <h2 id="kt-final-title">Get the ₹20,000 bundle for just ₹4,999</h2>
            <p>Order today and save over ₹15,000. Easy setup instructions are included.</p>
            <LeadButton className="kt-banner__btn">
              Get my kit for ₹4,999 <i aria-hidden="true">→</i>
            </LeadButton>
          </div>
          <span className="kt-banner__sun" aria-hidden="true" />
          <Image className="kt-banner__kit" src="/images/kit/play-kit.png" alt="" width={280} height={200} />
          <Image className="kt-banner__boy" src="/images/kit/kalqy-pointing.png" alt="" width={240} height={360} />
        </div>
      </div>
    </section>
  );
}
