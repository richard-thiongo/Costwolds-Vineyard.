"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealDirection = "up" | "left" | "right" | "zoom";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealDirection, string> = {
  up: "opacity-0 translate-y-8",
  left: "opacity-0 translate-y-6 lg:translate-y-0 lg:-translate-x-8",
  right: "opacity-0 translate-y-6 lg:translate-y-0 lg:translate-x-8",
  zoom: "opacity-0 scale-[0.96] translate-y-4",
};

const VISIBLE_CLASSES =
  "opacity-100 translate-y-0 translate-x-0 scale-100";

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        visible ? VISIBLE_CLASSES : HIDDEN_CLASSES[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
