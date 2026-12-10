"use client";

import type { TocItem } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { useEffect, useMemo, useRef, useState } from "react";

interface BlogTocProps {
  items: TocItem[];
  className?: string;
}

type TocGroup = {
  parent: TocItem;
  children: TocItem[];
};

const DEFAULT_TICK_COUNT = 36;

function tickFalloffWidth(distance: number, peakWidth: number, baseWidth: number) {
  if (distance >= 3) return baseWidth;
  if (distance === 0) return peakWidth;
  if (distance === 1) return Math.round((peakWidth + baseWidth) * 0.56);
  return Math.round((peakWidth + baseWidth * 2) / 3);
}

function groupTocItems(items: TocItem[]): TocGroup[] {
  const groups: TocGroup[] = [];

  for (const item of items) {
    if (item.depth === 3 && groups.length > 0) {
      groups[groups.length - 1].children.push(item);
    } else {
      groups.push({ parent: item, children: [] });
    }
  }

  return groups;
}

export function BlogToc({ items, className }: BlogTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tickCount, setTickCount] = useState<number>(DEFAULT_TICK_COUNT);
  const [anchorTicks, setAnchorTicks] = useState<number[]>([]);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const prefersReducedMotion = useSafeReducedMotion();

  const groups = useMemo(() => groupTocItems(items), [items]);

  const visibleItems = useMemo(() => {
    const result: TocItem[] = [];
    for (const group of groups) {
      result.push(group.parent);
      const isGroupActive =
        group.parent.id === activeId ||
        group.children.some((child) => child.id === activeId);
      if (isGroupActive && group.children.length > 0) {
        result.push(...group.children);
      }
    }
    return result;
  }, [groups, activeId]);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl || visibleItems.length === 0) return;

    itemRefs.current.length = visibleItems.length;

    const computeTicks = () => {
      const listRect = listEl.getBoundingClientRect();
      const totalHeight = Math.max(1, listRect.height);
      const nextTickCount = Math.max(
        24,
        Math.min(64, Math.round(totalHeight / 7))
      );

      const computed = visibleItems.map((_, idx) => {
        const el = itemRefs.current[idx];
        if (!el) {
          return Math.round(
            (idx / Math.max(1, visibleItems.length - 1)) * (nextTickCount - 1)
          );
        }
        const elRect = el.getBoundingClientRect();
        // Align tick peak with the first text line of each TOC item
        const lineCenterY = elRect.top - listRect.top + 9;
        const ratio = Math.min(1, Math.max(0, lineCenterY / totalHeight));
        return Math.round(ratio * (nextTickCount - 1));
      });

      setTickCount(nextTickCount);
      setAnchorTicks(computed);
    };

    computeTicks();

    const resizeObserver = new ResizeObserver(() => {
      computeTicks();
    });
    resizeObserver.observe(listEl);

    return () => resizeObserver.disconnect();
  }, [visibleItems]);

  useEffect(() => {
    if (items.length === 0) return;

    let frameId: number | null = null;

    const updateActiveHeading = () => {
      frameId = null;
      const offset = 140;
      let currentId = items[0].id;

      for (const item of items) {
        const target = document.getElementById(item.id);
        if (!target) continue;
        const top = target.getBoundingClientRect().top;
        if (top <= offset) {
          currentId = item.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateActiveHeading);
    };

    updateActiveHeading();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [items]);

  if (items.length === 0) return null;

  const activeIndex = Math.max(
    0,
    visibleItems.findIndex((item) => item.id === activeId)
  );
  const activeTick =
    anchorTicks[activeIndex] ??
    Math.round(
      (activeIndex / Math.max(1, visibleItems.length - 1)) * (tickCount - 1)
    );
  const hoveredTick =
    hoveredIndex !== null
      ? anchorTicks[hoveredIndex] ??
        Math.round(
          (hoveredIndex / Math.max(1, visibleItems.length - 1)) * (tickCount - 1)
        )
      : null;

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveId(id);
    setHoveredIndex(null);
    window.history.replaceState(null, "", `#${id}`);
  };

  const hasNestedChapters = visibleItems.some((item) => item.depth === 3);

  return (
    <nav
      aria-label="Table of contents"
      className={cn("relative select-none", className)}
    >
      <div className="relative flex items-stretch gap-5">
        {/* Vertical ruler of horizontal ticks */}
        <div
          aria-hidden="true"
          className="flex w-7 shrink-0 flex-col justify-between py-1.5"
        >
          {Array.from({ length: tickCount }).map((_, tickIdx) => {
            const distActive = Math.abs(tickIdx - activeTick);
            const distHover =
              hoveredTick !== null ? Math.abs(tickIdx - hoveredTick) : 99;

            const activeWidth = tickFalloffWidth(distActive, 24, 10);
            const hoverWidth = tickFalloffWidth(distHover, 20, 10);
            const width = Math.max(activeWidth, hoverWidth);

            const isActivePeak = distActive === 0;
            const isActiveNear = distActive === 1;
            const isHoverPeak = distHover === 0;
            const isHoverNear = distHover === 1;

            return (
              <span
                key={tickIdx}
                style={{ width: `${width}px` }}
                className={cn(
                  "block h-px origin-left",
                  !prefersReducedMotion &&
                    "transition-all duration-300 ease-monograph",
                  isActivePeak
                    ? "bg-foreground"
                    : isActiveNear || isHoverPeak
                    ? "bg-foreground/65"
                    : isHoverNear
                    ? "bg-foreground/35"
                    : "bg-foreground/15"
                )}
              />
            );
          })}
        </div>

        {/* Section links */}
        <ul ref={listRef} className="flex flex-1 flex-col space-y-3">
          {visibleItems.map((item, idx) => {
            const isActive = item.id === activeId;
            const isHovered = hoveredIndex === idx;
            const isChapter = item.depth === 3;

            return (
              <li
                key={item.id}
                className={cn(
                  isChapter && "pl-3",
                  !isChapter && hasNestedChapters && idx > 0 && "pt-1"
                )}
              >
                <a
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={cn(
                    "block leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
                    isChapter ? "text-xs font-normal" : "body-5",
                    !prefersReducedMotion &&
                      "transition-colors duration-300 ease-monograph",
                    isActive
                      ? "font-medium text-foreground"
                      : isHovered
                      ? "text-foreground/85"
                      : isChapter
                      ? "text-muted-foreground/80 hover:text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
