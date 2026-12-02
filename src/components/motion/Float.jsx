import { m, useReducedMotion } from "framer-motion";

/**
 * Decorative character image that pops in with a little overshoot when it scrolls into view, then bobs gently.
 * The idle bob is CSS (`translate` in motion.css), so it never fights the element's own layout transforms.
 *  bob: 1 | 2 | 3   three different bob speeds so neighbouring characters never move in sync
 *  from: where it flies in from (offsets in px)
 */
export function Float({ className = "", src, width, height, delay = 0, from = { y: 24 }, bob = 1, style }) {
  const reduce = useReducedMotion();
  return (
    <m.img
      className={`${className} kt-float kt-float--${bob}`.trim()}
      style={style}
      src={src}
      alt=""
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      initial={reduce ? false : { opacity: 0, scale: 0.6, ...from }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0, transition: { type: "spring", stiffness: 140, damping: 12, delay: 0.25 + delay } }}
      viewport={{ once: true, amount: 0.3 }}
    />
  );
}
