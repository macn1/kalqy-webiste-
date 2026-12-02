/** Razorpay Standard Checkout, client side. Only the public key id is used here; the key secret must never ship to the browser. */
const SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

export const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || "";
export const isTestKey = razorpayKey.startsWith("rzp_test_");

let loading;
function loadScript() {
  if (window.Razorpay) return Promise.resolve(true);
  loading ??= new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.onload = () => resolve(true);
    s.onerror = () => {
      loading = undefined;
      resolve(false);
    };
    document.body.appendChild(s);
  });
  return loading;
}

/**
 * Opens the Razorpay payment window. Resolves with the payment response on success,
 * rejects with an Error whose message is safe to show (user closed the window, payment failed, setup missing).
 */
export async function payWithRazorpay({ amountInr, name, email, phone, notes }) {
  if (!razorpayKey) throw new Error("Payments aren’t configured yet. Add VITE_RAZORPAY_KEY_ID to .env.local.");
  if (!(await loadScript())) throw new Error("Couldn’t load the payment window. Check your connection and try again.");

  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: razorpayKey,
      amount: Math.round(amountInr * 100), // paise
      currency: "INR",
      name: "KALQY",
      description: "KALQY Learning Kit · early bird",
      image: `${window.location.origin}/images/redesign/logo.png`,
      prefill: { name, email, contact: phone },
      notes,
      theme: { color: "#203eff" },
      handler: resolve,
      modal: { ondismiss: () => reject(new Error("Payment was cancelled.")) },
    });
    rzp.on("payment.failed", (r) => reject(new Error(r?.error?.description || "Payment failed. Please try again.")));
    rzp.open();
  });
}
