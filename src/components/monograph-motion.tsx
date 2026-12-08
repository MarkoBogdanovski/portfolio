"use client";

import { motion, useReducedMotion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export const MONOGRAPH_EASE = [0.22, 1, 0.36, 1] as const;

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function SectionReveal({
  children,
  className,
  delay = 0,
}: SectionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: MONOGRAPH_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TaglineRevealProps {
  text: string;
  className?: string;
}

export function TaglineReveal({ text, className }: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(/\s+/);
  const [revealedCount, setRevealedCount] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealedCount(words.length);
      return;
    }

    let frameId: number | null = null;
    let isVisible = false;

    const updateProgress = () => {
      frameId = null;
      const node = containerRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.32;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / Math.max(1, start - end))
      );

      setRevealedCount(Math.round(progress * words.length));
    };

    const scheduleUpdate = () => {
      if (!isVisible || frameId !== null) return;
      frameId = window.requestAnimationFrame(updateProgress);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          scheduleUpdate();
        }
      },
      { threshold: 0 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [prefersReducedMotion, words.length]);

  return (
    <div ref={containerRef} className={className}>
      <p className="heading-2 max-w-[680px] text-foreground">
        {words.map((word, index) => {
          const isActive = prefersReducedMotion || index < revealedCount;
          return (
            <span
              key={`${word}-${index}`}
              className="inline-block transition-opacity duration-500 ease-monograph"
              style={{ opacity: isActive ? 1 : 0.28 }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </span>
          );
        })}
      </p>
    </div>
  );
}
