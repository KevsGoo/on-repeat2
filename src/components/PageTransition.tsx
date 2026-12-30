"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_OUT } from "@/lib/motion";

/**
 * Enter-only page transition.
 *
 * The previous route is not held on screen: the new page fades in over the
 * paper field, so navigation never waits on an exit animation. Only opacity
 * is animated — a transform here would turn fixed descendants (the mobile
 * menu, dialogs) into page-relative elements and cause a jump.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const hasMounted = useRef(false);

  useEffect(() => {
    hasMounted.current = true;
  }, []);

  // The admin is a separate product and keeps its own immediate navigation.
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <div className="bg-[#F4EFE5]">
      <motion.div
        key={pathname}
        initial={hasMounted.current && !reduceMotion ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : DURATION.page, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </div>
  );
}
