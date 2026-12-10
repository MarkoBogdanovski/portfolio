"use client";

import { cn } from "@/lib/utils";
import type { Mermaid } from "nextra/components";
import type { ComponentProps } from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));
}

function MermaidDiagram({ chart }: { chart: string }) {
  const rawId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        setIsVisible(true);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !containerRef.current) return;

    let cancelled = false;
    let renderSeq = 0;
    const htmlElement = document.documentElement;
    const baseId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "") || "diagram"}`;

    const renderChart = async () => {
      if (cancelled || !containerRef.current) return;

      const isDarkTheme =
        htmlElement.classList.contains("dark") ||
        htmlElement.getAttribute("data-theme") === "dark";

      try {
        const { default: mermaid } = await import("mermaid");
        if (cancelled || !containerRef.current) return;

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          fontFamily: "inherit",
          themeCSS: "margin: 1.5rem auto 0;",
          theme: isDarkTheme ? "dark" : "default",
        });

        const renderId = `${baseId}-${++renderSeq}`;
        const { svg } = await mermaid.render(
          renderId,
          chart.replaceAll("\\n", "\n")
        );

        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Error while rendering mermaid", error);
        }
      }
    };

    const observer = new MutationObserver(() => {
      void renderChart();
    });
    observer.observe(htmlElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    void renderChart();

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, isVisible, rawId]);

  return <div ref={containerRef} />;
}

export function BlogMermaid({ chart }: ComponentProps<typeof Mermaid>) {
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [baseSize, setBaseSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef(1);
  const baseSizeRef = useRef<{ width: number; height: number } | null>(null);
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  } | null>(null);

  const ensureBaseSize = useCallback(() => {
    if (baseSizeRef.current) return baseSizeRef.current;
    const svg = stageRef.current?.querySelector("svg");
    if (!svg) return null;

    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const measured = {
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    };
    baseSizeRef.current = measured;
    setBaseSize(measured);
    return measured;
  }, []);

  const applyZoom = useCallback(
    (updater: (prev: number) => number) => {
      const next = clampZoom(updater(zoomRef.current));
      if (next === zoomRef.current) return;
      if (next === 1) {
        baseSizeRef.current = null;
        setBaseSize(null);
      } else {
        ensureBaseSize();
      }
      zoomRef.current = next;
      setZoom(next);
    },
    [ensureBaseSize]
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
      applyZoom((prev) => prev + delta);
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      viewport.removeEventListener("wheel", onWheel);
    };
  }, [applyZoom]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        baseSizeRef.current = null;
        zoomRef.current = 1;
        setBaseSize(null);
        setZoom(1);
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport || e.button !== 0) return;
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: viewport.scrollLeft,
      scrollTop: viewport.scrollTop,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    const drag = dragStateRef.current;
    if (!viewport || !drag) return;
    viewport.scrollLeft = drag.scrollLeft - (e.clientX - drag.startX);
    viewport.scrollTop = drag.scrollTop - (e.clientY - drag.startY);
  };

  const stopDragging = () => {
    if (!dragStateRef.current) return;
    dragStateRef.current = null;
    setIsDragging(false);
  };

  const handleReset = () => {
    baseSizeRef.current = null;
    zoomRef.current = 1;
    setBaseSize(null);
    setZoom(1);
    const viewport = viewportRef.current;
    if (viewport) {
      viewport.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    }
  };

  const handleToggleFullscreen = () => {
    baseSizeRef.current = null;
    zoomRef.current = 1;
    setBaseSize(null);
    setZoom(1);
    setIsFullscreen((prev) => !prev);
  };

  const isCustomZoom = zoom !== 1 && baseSize !== null;
  const scaledWidth = isCustomZoom ? Math.round(baseSize.width * zoom) : null;
  const scaledHeight = isCustomZoom ? Math.round(baseSize.height * zoom) : null;

  return (
    <div
      className={cn(
        "not-prose overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        isFullscreen
          ? "fixed inset-4 z-50 flex flex-col bg-card/95 backdrop-blur-sm"
          : "my-6"
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary/55 px-4 py-2">
        <div className="flex items-center gap-2">
          <span
            className="size-2 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Diagram
          </span>
          <span className="hidden font-mono text-[11px] text-muted-foreground/75 sm:inline">
            · Ctrl + scroll or drag to pan
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => applyZoom((z) => z - ZOOM_STEP)}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out diagram"
            className="rounded-md border border-border bg-background px-2 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            −
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset zoom to 100%"
            className="min-w-[3.25rem] rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => applyZoom((z) => z + ZOOM_STEP)}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in diagram"
            className="rounded-md border border-border bg-background px-2 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            +
          </button>
          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="ml-1 rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isFullscreen ? "Close" : "Expand"}
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={cn(
          "overflow-auto p-4 sm:p-6 select-none",
          isFullscreen ? "flex-1" : "max-h-[600px]",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        <div
          ref={stageRef}
          style={
            scaledWidth && scaledHeight
              ? {
                  width: `${scaledWidth}px`,
                  height: `${scaledHeight}px`,
                }
              : undefined
          }
          className={cn(
            "mx-auto",
            isCustomZoom
              ? "[&_svg]:!h-full [&_svg]:!w-full [&_svg]:!max-w-none"
              : "[&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
          )}
        >
          <MermaidDiagram chart={chart} />
        </div>
      </div>
    </div>
  );
}
