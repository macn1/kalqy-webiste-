import { CheckoutPage } from "@/components/checkout/CheckoutPage";
import { pageMeta } from "@/utils/metadata";

export const metadata = {
  ...pageMeta("Checkout · KALQY Learning Kit", "Complete your KALQY Learning Kit early bird order.", "/checkout"),
  robots: { index: false, follow: false },
};

export default function Checkout() {
  return <CheckoutPage />;
}
