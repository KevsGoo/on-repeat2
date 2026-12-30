"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Stagger in milliseconds. Keep it small (0–240ms). */
  delay?: number;
  /** Entrance travel direction. Azione slides panels in from the sides. */
  direction?: "up" | "left" | "right";
  /**
   * Stamp press instead of a slide: the element lands from slightly above
   * scale with a short settle. Uses the individual `translate`/`scale`
   * properties, so an element's own `transform` (a rotated stamp, say)
   * survives the entrance.
   */
  press?: boolean;
}

type RevealState = "idle" | "hidden" | "visible";

/**
 * One quiet entrance per element, only when it is below the fold.
 *
 * SSR and no-JS keep the content visible. After hydration, elements that are
 * already in the viewport stay visible (no above-the-fold flash); elements
 * further down are hidden and revealed once by IntersectionObserver.
 */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  direction = "up",
  press = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("visible");
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setState("visible");
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setState("visible");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("visible");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      className={className}
      data-reveal=""
      data-reveal-state={state}
      data-reveal-direction={direction === "up" ? undefined : direction}
      data-reveal-press={press ? "" : undefined}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
