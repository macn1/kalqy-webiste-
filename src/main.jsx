import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@/styles/tokens.css";
import "@/styles/global.css";
import "@/styles/components.css";
import "@/styles/experience.css";
import "@/styles/hero.css";
import "@/styles/redesign.css";
import "@/styles/redesign-sections.css";
import "@/styles/redesign-experience.css";
import "@/styles/redesign-rest.css";
import "@/styles/redesign-tablet.css";
import "@/styles/redesign-mobile.css";
import "@/styles/motion.css";
import "@/styles/hero-slides.css";
import "@/styles/how-it-works.css";
import "@/styles/about.css";
import "@/styles/explore.css";
import "@/styles/for-parents.css";
import "@/styles/for-schools.css";
import "@/styles/contact.css";
import "@/styles/privacy.css";
import "@/styles/kit.css";
import "@/styles/checkout.css";
import "@/styles/order-confirmed.css";
import "@/styles/playful.css";
import "@/styles/lead-modal.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MotionProvider>
        <App />
      </MotionProvider>
    </BrowserRouter>
  </StrictMode>,
);
