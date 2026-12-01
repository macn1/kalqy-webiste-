import { useEffect } from "react";
import { KitHero } from "@/components/kit/KitHero";
import { KitInside, KitOrder, KitPlaying, KitWhy, KitFaq, KitFinal } from "@/components/kit/KitSections";
import { pageMeta } from "@/utils/metadata";

export const metadata = pageMeta(
  "The KALQY Learning Kit",
  "The KALQY Learning Kit bundles hands-on toys, movement games and the Parent App in one box. Early bird price ₹4,999 instead of ₹20,000.",
  "/kit",
);

export default function KitPage() {
  // Same hook the home page uses: switches the shared header and footer to their tablet / mobile layouts.
  useEffect(() => {
    document.body.classList.add("home-tablet", "kt-page");
    return () => document.body.classList.remove("home-tablet", "kt-page");
  }, []);
  return (
    <div className="kt">
      <KitHero />
      <KitInside />
      <KitOrder />
      <KitPlaying />
      <KitWhy />
      <KitFaq />
      <KitFinal />
    </div>
  );
}
