import { ArrowRight, Github, Linkedin, Mail, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { PROFILE } from "@/lib/site-data";

import { ResumeButton, btnOutline, btnPrimary } from "./ResumeButton";

const ROLES = PROFILE.typingRoles;

function TypingRoles() {
  const [s, setS] = useState({ w: 0, n: (ROLES[0] ?? "").length, del: false });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    const word = ROLES[s.w] ?? "";
    const atEnd = !s.del && s.n === word.length;
    const t = setTimeout(
      () =>
        setS((p) => {
          const w = ROLES[p.w] ?? "";
          if (!p.del && p.n === w.length) return { ...p, del: true };
          if (p.del && p.n === 0) return { w: (p.w + 1) % ROLES.length, n: 0, del: false };
          return { ...p, n: p.n + (p.del ? -1 : 1) };
        }),
      atEnd ? 1600 : s.del ? 45 : 95,
    );
    return () => clearTimeout(t);
  }, [s, paused]);

  const text = (ROLES[s.w] ?? "").slice(0, s.n);

  return (
    <div className="mt-5 flex items-center gap-3 font-display text-2xl font-semibold sm:text-3xl">
      <span className="sr-only">{ROLES.join(", ")}</span>
      <span aria-hidden className="text-muted-foreground">
        I'm a{" "}
        <span className="text-gradient">{text}</span>
        <span className="anim-caret ml-0.5 inline-block h-7 w-0.5 translate-y-1 bg-primary" />
      </span>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play typing animation" : "Pause typing animation"}
        className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
      </button>
    </div>
  );
}

function MiniBars() {
  const bars = [38, 62, 46, 78, 56, 90];
  return (
    <svg viewBox="0 0 120 70" className="h-16 w-28" aria-hidden>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={6 + i * 19}
          y={70 - h * 0.7}
          width="12"
          height={h * 0.7}
          rx="3"
          className={i % 2 ? "anim-bar fill-violet" : "anim-bar fill-primary"}
          style={{ animationDelay: `${i * 0.25}s` }}
        />
      ))}
    </svg>
  );
}

function MiniLine() {
  return (
    <svg viewBox="0 0 140 60" className="h-14 w-32" aria-hidden>
      <path
        d="M4 48 L28 36 L50 42 L74 20 L98 28 L136 6"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-line stroke-highlight"
      />
      {[
        [28, 36],
        [74, 20],
        [136, 6],
      ].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r="3.5" className="fill-highlight" />
      ))}
    </svg>
  );
}

function MiniDonut() {
  return (
    <svg viewBox="0 0 60 60" className="size-14" aria-hidden>
      <circle cx="30" cy="30" r="22" fill="none" strokeWidth="9" className="stroke-muted" />
      <circle
        cx="30"
        cy="30"
        r="22"
        fill="none"
        strokeWidth="9"
        strokeDasharray="92 138"
        strokeLinecap="round"
        transform="rotate(-90 30 30)"
        className="stroke-primary"
      />
      <circle
        cx="30"
        cy="30"
        r="22"
        fill="none"
        strokeWidth="9"
        strokeDasharray="34 138"
        strokeDashoffset="-98"
        strokeLinecap="round"
        transform="rotate(-90 30 30)"
        className="stroke-violet"
      />
    </svg>
  );
}

function Portrait() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <div className="anim-pulse-glow absolute inset-0 rounded-full bg-brand opacity-60 blur-3xl" />
      <div className="anim-spin-slow absolute inset-2 rounded-full border border-dashed border-primary/40" />
      <div className="absolute inset-8 rounded-full bg-brand p-[3px] shadow-[var(--shadow-glow-violet)]">
        <div className="relative size-full overflow-hidden rounded-full bg-surface">
          {PROFILE.photoUrl ? (
            <img
              src={PROFILE.photoUrl}
              alt={`Portrait of ${PROFILE.name}`}
              fetchPriority="high"
              className="size-full object-cover"
            />
          ) : (
            <div className="bg-brand-soft grid size-full place-items-center">
              <div className="text-center">
                <span className="text-gradient font-display text-7xl font-bold sm:text-8xl">SA</span>
                <p className="mt-2 text-xs tracking-[0.25em] text-muted-foreground uppercase">
                  Photo coming soon
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="glass anim-float absolute -top-2 -left-2 rounded-2xl p-3 sm:-left-8">
        <MiniBars />
      </div>
      <div className="glass anim-float-slow absolute -right-2 bottom-10 rounded-2xl p-3 sm:-right-8">
        <MiniLine />
      </div>
      <div className="glass anim-float absolute bottom-0 left-4 rounded-2xl p-2.5 [animation-delay:1.5s]">
        <MiniDonut />
      </div>
    </div>
  );
}

const socials = [
  { href: PROFILE.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: PROFILE.github, label: "GitHub", Icon: Github },
  { href: `mailto:${PROFILE.email}`, label: "Email", Icon: Mail },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socials.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={label}
            className={
              label === "LinkedIn"
                ? "glass linkedin-hover grid size-11 place-items-center rounded-full text-muted-foreground"
                : "glass glow-hover grid size-11 place-items-center rounded-full text-muted-foreground hover:text-primary"
            }
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-28">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-highlight shadow-[0_0_12px_var(--highlight)]" />
            Open to Data Analyst and BI Developer roles
          </p>
          <h1 className="mt-6 text-4xl leading-[1.05] font-bold text-foreground sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-gradient">Sriramula Akhil</span>
          </h1>
          <TypingRoles />
          <p className="mt-3 text-sm font-medium tracking-wide text-primary">{PROFILE.headline}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {PROFILE.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={btnPrimary}>
              Explore My Projects
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <ResumeButton className={btnOutline} />
            <a href="#contact" className={btnOutline}>
              Contact Me
            </a>
          </div>
          <SocialLinks className="mt-9" />
        </div>
        <Portrait />
      </div>
    </section>
  );
}
