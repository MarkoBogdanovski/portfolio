"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { ArrowUpRightIcon } from "@/components/monograph-icons";
import { MONOGRAPH_EASE } from "@/components/monograph-motion";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "/#about", match: "/" },
  { label: "Case studies", href: "/case-studies", match: "/case-studies" },
  { label: "Experience", href: "/#experience", match: "/" },
  { label: "Projects", href: "/#projects", match: "/" },
  { label: "Blog", href: "/blog", match: "/blog" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-40 px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border border-border bg-background/85 px-4 py-2 backdrop-blur-md transition-colors duration-300 ease-monograph"
        >
          <Link
            href="/"
            className="title-2 font-semibold tracking-tight text-foreground transition-opacity duration-300 ease-monograph hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
          >
            MB.
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.match === "/"
                  ? pathname === "/" && item.label === "About"
                  : pathname.startsWith(item.match);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "title-4 rounded-full px-3 py-1.5 transition-colors duration-300 ease-monograph active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`mailto:${DATA.contact.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-2 button-sm text-background transition-all duration-300 ease-monograph hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{DATA.contact.email}</span>
              <ArrowUpRightIcon className="size-3.5" />
            </Link>

            <ModeToggle />

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="relative flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-300 ease-monograph hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
            >
              <span className="sr-only">Menu</span>
              <span
                className={cn(
                  "absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-monograph",
                  mobileOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
                )}
              />
              <span
                className={cn(
                  "absolute h-0.5 w-4 rounded-full bg-current transition-opacity duration-300 ease-monograph",
                  mobileOpen ? "opacity-0" : "opacity-100"
                )}
              />
              <span
                className={cn(
                  "absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-monograph",
                  mobileOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: MONOGRAPH_EASE }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-background/95 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{
                    opacity: 0,
                    y: prefersReducedMotion ? 0 : 24,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.06, 0.36),
                    ease: MONOGRAPH_EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="heading-3 block py-2 text-foreground transition-opacity duration-300 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3 border-t border-border pt-6">
              <Link
                href={`mailto:${DATA.contact.email}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-4 py-3 button-md text-background transition-opacity duration-300 hover:opacity-90 active:scale-[0.98]"
              >
                <span>{DATA.contact.email}</span>
                <ArrowUpRightIcon className="size-4" />
              </Link>
              <div className="flex items-center justify-center gap-6 pt-2">
                <Link
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  className="caption-1 text-muted-foreground hover:text-foreground"
                >
                  GitHub
                </Link>
                <Link
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  className="caption-1 text-muted-foreground hover:text-foreground"
                >
                  LinkedIn
                </Link>
                <Link
                  href={DATA.contact.social.Resume.url}
                  target="_blank"
                  className="caption-1 text-muted-foreground hover:text-foreground"
                >
                  Resume PDF
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
