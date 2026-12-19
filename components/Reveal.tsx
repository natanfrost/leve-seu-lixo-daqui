"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  /** Side the content slides in from while fading in. */
  from?: "left" | "right";
  className?: string;
  children: ReactNode;
};

/**
 * Fades its content in (sliding slightly from the left or right) the first
 * time it scrolls into view. The element renders as a plain <div>, so pass the
 * layout classes (e.g. "container split") through `className`.
 */
export default function Reveal({ from = "left", className = "", children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = [className, "reveal", `reveal-${from}`, visible ? "is-visible" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes}>
      {children}
    </div>
  );
}
