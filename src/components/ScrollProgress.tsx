"use client";

import { motion, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";

/**
 * Reading progress, driven by a motion value instead of React state.
 * No per-scroll re-render, no spring, no layout work.
 */
export default function ScrollProgress() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  if (pathname.startsWith("/admin")) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-[2px] origin-left"
      style={{
        scaleX: scrollYProgress,
        backgroundColor: "var(--or-rust, #813413)",
      }}
    />
  );
}
