import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Image from "@/components/common/Image";
import Link from "@/components/common/Link";
import { saveOrder } from "@/components/checkout/OrderConfirmedPage";
import { isTestKey, payWithRazorpay } from "@/utils/razorpay";

const steps = ["Your kit", "Your details", "Payment", "Confirmed"];
const ages = ["3 years", "4 years", "5 years", "6 years", "7 years"];
const states = [
  "Andhra Pradesh", "Assam", "Bihar", "Delhi", "Goa", "Gujarat", "Haryana", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana",
  "Uttar Pradesh", "West Bengal", "Other",
];
const payments = [
  { id: "upi", title: "UPI", desktop: "Pay instantly from any UPI app", mobile: "GPay, PhonePe, Paytm and more", chips: ["GPay", "PhonePe", "Paytm"] },
  { id: "card", title: "Debit or credit card", desktop: "Visa, Mastercard, RuPay", mobile: "Visa, Mastercard, RuPay" },
  { id: "netbanking", title: "Net banking", desktop: "All major Indian banks", mobile: "All major Indian banks" },
];

const empty = { name: "", phone: "", email: "", age: "", street: "", city: "", pincode: "", state: "" };

function Field({ label, id, error, children, className = "" }) {
  return (
    <div className={`co-field ${className}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? <p className="co-error">{error}</p> : null}
    </div>
  );
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const [f, setF] = useState(empty);
  const [pay, setPay] = useState("upi");
  const [errors, setErrors] = useState({});
  const [coupon, setCoupon] = useState("");
  const [couponMsg, setCouponMsg] = useState("");
  const [done, setDone] = useState(null);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  useEffect(() => {
    document.body.classList.add("co-page");
    return () => document.body.classList.remove("co-page");
  }, []);

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Enter the parent’s name";
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10))) er.phone = "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Enter a valid email address";
    if (!f.age) er.age = "Select your child’s age";
    if (f.street.trim().length < 4) er.street = "Enter your house / street";
    if (f.city.trim().length < 2) er.city = "Enter your city";
    if (!/^\d{6}$/.test(f.pincode)) er.pincode = "Enter a 6-digit pincode";
    if (!f.state) er.state = "Select your state";
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(`co-${Object.keys(er)[0]}`)?.focus();
      return;
    }
    if (paying) return;
    setPayError("");
    setPaying(true);
    try {
      const res = await payWithRazorpay({
        amountInr: 4999,
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone.replace(/\D/g, "").slice(-10),
        notes: {
          child_age: f.age,
          address: `${f.street.trim()}, ${f.city.trim()}, ${f.state} ${f.pincode}`,
          preferred_method: pay,
        },
      });
      setDone(res.razorpay_payment_id);
      const order = { paymentId: res.razorpay_payment_id, amount: 4999 };
      saveOrder(order);
      navigate("/order-confirmed", { state: { order }, replace: true });
    } catch (err) {
      setPayError(err.message);
    } finally {
      setPaying(false);
    }
  };

  const applyCoupon = () => {
    setCouponMsg(coupon.trim() ? "That coupon code isn’t valid." : "Enter a coupon code first.");
  };

  const cls = (k) => (errors[k] ? "is-invalid" : "");

  return (
    <div className="co">
      <header className="co-top">
        <div className="co-top__in">
          <button type="button" className="co-back" aria-label="Back to the kit" onClick={() => navigate("/kit")}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <Link href="/" className="co-logo" aria-label="KALQY home">
            <Image src="/images/redesign/logo.png" alt="KALQY" width={172} height={50} priority />
          </Link>

          <ol className="co-steps" aria-label="Checkout progress">
            {steps.map((s, i) => (
              <li key={s} className={i === 0 ? "is-done" : i === 1 ? "is-now" : ""} aria-current={i === 1 ? "step" : undefined}>
                <span className="co-steps__dot">
                  {i === 0 ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </span>
                {s}
              </li>
            ))}
          </ol>

          <span className="co-secure">
            <span aria-hidden="true">🔒</span>
            <b>Secure checkout</b>
          </span>
          <span className="co-lock" aria-hidden="true">🔒</span>
        </div>

        <div className="co-progress">
          <div className="co-progress__bars" aria-hidden="true">
            <i className="on" /><i className="on" /><i /><i />
          </div>
          <p>
            <span>Step 2 of 4 · Your details</span>
            <b>Secure checkout</b>
          </p>
        </div>
      </header>

      <div className="co-body">
        <form className="co-main" onSubmit={submit} noValidate>
          <div className="co-intro">
            <h1>Almost there! Get your early bird kit</h1>
            <p>It takes about a minute. You pay the early bird price of ₹4,999 and save over ₹15,000.</p>
          </div>

          <div className="co-mini" aria-hidden="true">
            <Image src="/images/brand/kit-image.jpg" alt="" width={86} height={64} />
            <div>
              <span className="co-chip">EARLY BIRD</span>
              <strong>KALQY Learning Kit</strong>
            </div>
            <p>
              ₹4,999<small>total <i>⌄</i></small>
            </p>
          </div>

          {isTestKey ? <p className="co-test">Test mode: no real money is charged. Use Razorpay’s test card or UPI <b>success@razorpay</b>.</p> : null}
          {done ? (
            <p className="co-notice" role="status">
              Payment received. Your payment ID is <b>{done}</b>. We’ll confirm your order on WhatsApp shortly.
            </p>
          ) : null}
          {payError ? <p className="co-notice co-notice--err" role="alert">{payError}</p> : null}

          <section className="co-card" aria-labelledby="co-h1">
            <h2 id="co-h1"><span>1</span>Your details</h2>
            <div className="co-grid co-grid--2">
              <Field label="Parent’s name" id="co-name" error={errors.name}>
                <input id="co-name" className={cls("name")} value={f.name} onChange={set("name")} autoComplete="name" placeholder="Ananya Menon" />
              </Field>
              <Field label="Phone (WhatsApp)" id="co-phone" error={errors.phone}>
                <input id="co-phone" className={cls("phone")} value={f.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91  98765 43210" />
              </Field>
              <Field label="Email address" id="co-email" error={errors.email}>
                <input id="co-email" className={cls("email")} value={f.email} onChange={set("email")} type="email" autoComplete="email" placeholder="you@example.com" />
              </Field>
              <Field label="Child’s age" id="co-age" error={errors.age}>
                <select id="co-age" required className={cls("age")} value={f.age} onChange={set("age")}>
                  <option value="">Select age</option>
                  {ages.map((a) => <option key={a}>{a}</option>)}
                </select>
              </Field>
            </div>
          </section>

          <section className="co-card" aria-labelledby="co-h2">
            <h2 id="co-h2"><span>2</span>Delivery address</h2>
            <div className="co-grid">
              <Field label="House / flat, street" id="co-street" error={errors.street}>
                <input id="co-street" className={cls("street")} value={f.street} onChange={set("street")} autoComplete="street-address" placeholder="Flat 4B, Rose Gardens, MG Road" />
              </Field>
              <div className="co-grid co-grid--3">
                <Field label="City" id="co-city" error={errors.city}>
                  <input id="co-city" className={cls("city")} value={f.city} onChange={set("city")} autoComplete="address-level2" placeholder="Kozhikode" />
                </Field>
                <Field label="Pincode" id="co-pincode" error={errors.pincode}>
                  <input id="co-pincode" className={cls("pincode")} value={f.pincode} onChange={set("pincode")} inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="673001" />
                </Field>
                <Field label="State" id="co-state" error={errors.state} className="co-state">
                  <select id="co-state" required className={cls("state")} value={f.state} onChange={set("state")}>
                    <option value="">Select state</option>
                    {states.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
              </div>
            </div>
          </section>

          <section className="co-card" aria-labelledby="co-h3">
            <h2 id="co-h3"><span>3</span>Payment</h2>
            <div className="co-pays" role="radiogroup" aria-label="Payment method">
              {payments.map((p) => (
                <label key={p.id} className={`co-pay${pay === p.id ? " is-on" : ""}`}>
                  <input type="radio" name="pay" value={p.id} checked={pay === p.id} onChange={() => setPay(p.id)} />
                  <span className="co-pay__dot" aria-hidden="true" />
                  <span className="co-pay__txt">
                    <b>{p.title}</b>
                    <small className="co-d">{p.desktop}</small>
                    <small className="co-m">{p.mobile}</small>
                  </span>
                  {p.chips ? (
                    <span className="co-pay__chips" aria-hidden="true">
                      {p.chips.map((c) => <em key={c}>{c}</em>)}
                    </span>
                  ) : null}
                </label>
              ))}
            </div>

            <button type="submit" className="co-payBtn co-d" disabled={paying || !!done}>
              <span aria-hidden="true">🔒</span>
              {paying ? "Opening payment…" : done ? "Paid" : "Pay ₹4,999 securely"}
              <i aria-hidden="true">→</i>
            </button>
            <p className="co-legal">By paying, you order one KALQY Learning Kit at the early bird price of ₹4,999 (worth ₹20,000).</p>
          </section>
          <ul className="co-perks co-perks--m">
            <li><span aria-hidden="true">★</span>Early bird price applied</li>
            <li><span aria-hidden="true">📘</span>Setup instructions included</li>
            <li><span aria-hidden="true">💬</span>Order updates on WhatsApp</li>
          </ul>

          <div className="co-paybar">
            <p>
              <span>Early bird price · worth ₹20,000</span>
              <b>Total ₹4,999</b>
            </p>
            <button type="submit" className="co-payBtn" disabled={paying || !!done}>
              <span aria-hidden="true">🔒</span>
              {paying ? "Opening payment…" : done ? "Paid" : "Pay ₹4,999 securely"}
              <i aria-hidden="true">→</i>
            </button>
          </div>
        </form>

        <aside className="co-side" aria-label="Order summary">
          <div className="co-sum">
            <h2>Order summary</h2>
            <div className="co-sum__item">
              <Image src="/images/brand/kit-image.jpg" alt="" width={152} height={114} />
              <div>
                <span className="co-chip">EARLY BIRD</span>
                <strong>KALQY Learning Kit</strong>
                <small>Qty 1 · Toys, games, Parent App, setup guide</small>
              </div>
            </div>
            <dl>
              <div><dt>Bundle value</dt><dd className="is-old">₹20,000</dd></div>
              <div><dt>Early bird price</dt><dd>₹4,999</dd></div>
              <div><dt>Early bird saving</dt><dd className="is-save">− ₹15,001</dd></div>
            </dl>
            <div className="co-coupon">
              <input value={coupon} onChange={(e) => { setCoupon(e.target.value); setCouponMsg(""); }} placeholder="Have a coupon code?" aria-label="Coupon code" />
              <button type="button" onClick={applyCoupon}>Apply</button>
            </div>
            {couponMsg ? <p className="co-coupon__msg" role="status">{couponMsg}</p> : null}
            <p className="co-total"><span>Total to pay</span><b>₹4,999</b></p>
          </div>

          <ul className="co-perks">
            <li><span aria-hidden="true">★</span>Early bird price applied: you save over ₹15,000</li>
            <li><span aria-hidden="true">📘</span>Step-by-step setup instructions included</li>
            <li><span aria-hidden="true">💬</span>Order updates on WhatsApp</li>
          </ul>

          <div className="co-mascot">
            <Image src="/images/kit/kalqy-3d.png" alt="" width={120} height={213} />
            <p>You’re one step away from <b>the ₹20,000 bundle!</b></p>
          </div>
        </aside>
      </div>
    </div>
  );
}
