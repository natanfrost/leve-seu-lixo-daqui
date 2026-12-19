"use client";

import { ReactNode, useEffect, useRef } from "react";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  direction: "left" | "right";
  id?: string;
};

export default function RevealSection({
  children,
  className = "",
  direction,
  id,
}: RevealSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        section.classList.toggle("is-visible", entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`reveal reveal-from-${direction}${className ? ` ${className}` : ""}`}
    >
      {children}
    </section>
  );
}
