"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Whole-viewport page transitions: the previous route fades/blurs out, the
 * next one scales/blurs in. Keyed by pathname so every client-side
 * navigation (landing hero → app routes included) animates.
 *
 * Animations are cosmetic — `prefers-reduced-motion` disables them and the
 * tree structure never changes, so content always renders.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  // Next keeps scroll position across client navigations; start every route
  // at the top (unless the user explicitly anchored to a hash).
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={reduced ? false : { opacity: 0, scale: 0.985, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={reduced ? undefined : { opacity: 0, scale: 1.012, filter: "blur(10px)" }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
