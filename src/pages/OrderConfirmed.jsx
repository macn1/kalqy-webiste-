import { OrderConfirmedPage } from "@/components/checkout/OrderConfirmedPage";
import { pageMeta } from "@/utils/metadata";

export const metadata = {
  ...pageMeta("Order confirmed · KALQY Learning Kit", "Your KALQY Learning Kit order is confirmed.", "/order-confirmed"),
  robots: { index: false, follow: false },
};

export default function OrderConfirmed() {
  return <OrderConfirmedPage />;
}
