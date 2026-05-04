"use client";

import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
  "--reveal-y": string;
};

export function Reveal({
  as: Component = "div",
  children,
  className = "",
  delay = 0,
  y = 16,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!element || reduceMotion || !("IntersectionObserver" in window)) {
      setReady(true);
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.16 },
    );

    observer.observe(element);
    setReady(true);

    return () => observer.disconnect();
  }, []);

  const style: RevealStyle = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-y": `${y}px`,
  };

  return (
    <Component
      className={`reveal-motion ${ready ? "reveal-motion-ready" : ""} ${
        visible ? "reveal-motion-visible" : ""
      } ${className}`}
      ref={ref}
      style={style}
    >
      {children}
    </Component>
  );
}
