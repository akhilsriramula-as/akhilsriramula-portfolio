import { Linkedin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { NAV, PROFILE } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { ResumeButton, btnPrimary } from "./ResumeButton";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const n of NAV) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        open
          ? "border-b border-border bg-background/95 backdrop-blur-xl"
          : scrolled
            ? "glass border-x-0 border-t-0"
            : "border-b border-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5 md:h-20 md:px-8"
      >
        <a href="#home" className="flex shrink-0 items-center gap-2.5" aria-label="AKHIL, home">
          <span className="grid size-9 place-items-center rounded-xl bg-brand font-display text-lg font-bold text-primary-foreground">
            A
          </span>
          <span className="font-display text-lg font-bold tracking-[0.12em] text-foreground sm:text-xl sm:tracking-[0.18em]">
            {PROFILE.logo}
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  active === n.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="linkedin-hover grid size-10 shrink-0 place-items-center rounded-full border border-border text-muted-foreground"
          >
            <Linkedin className="size-5" />
          </a>
          <ResumeButton
            label="Resume"
            className={cn(btnPrimary, "px-4 py-2 sm:px-5 sm:py-2.5")}
          />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-border text-foreground xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-5 pb-5 sm:grid-cols-4 xl:hidden">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-xl border border-border px-4 py-3 text-sm font-medium",
                  active === n.id ? "bg-primary/10 text-primary" : "text-muted-foreground",
                )}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
