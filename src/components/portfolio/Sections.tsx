import {
  Bot,
  Boxes,
  Briefcase,
  Brush,
  CalendarDays,
  ChartColumn,
  ChartPie,
  Check,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  GraduationCap,
  Network,
  Search,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";

import {
  ABOUT,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SERVICES,
  SERVICES_INTRO,
  SKILLS,
  STATS,
} from "@/lib/site-data";

import { Reveal, SectionHeading } from "./Reveal";

const ICONS: Record<string, LucideIcon> = {
  code: Code2,
  database: Database,
  chart: ChartColumn,
  search: Search,
  network: Network,
  tools: Bot,
  clean: Brush,
  pie: ChartPie,
  report: FileSpreadsheet,
  target: Target,
  library: Boxes,
  ai: Sparkles,
  git: GitBranch,
};
const iconFor = (key: string): LucideIcon => ICONS[key] ?? ChartColumn;

const shell = "mx-auto max-w-7xl px-5 md:px-8";
const section = "relative py-20 md:py-28";

export function About() {
  return (
    <section id="about" className={section}>
      <div className={shell}>
        <SectionHeading eyebrow="Who I am" title="About Me" />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground">
            {ABOUT.map((p, i) => (
              <p key={i} className={i === 0 ? "text-lg text-foreground/90" : undefined}>
                {p}
              </p>
            ))}
          </Reveal>
          <div className="grid grid-cols-2 gap-4 self-start">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="glass glow-hover h-full rounded-2xl p-5 sm:p-6">
                  <p className="text-gradient font-display text-3xl font-bold sm:text-4xl">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  Icon,
  children,
}: {
  Icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto max-w-3xl pl-14 sm:pl-20">
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-5 w-px bg-linear-to-b from-primary via-violet to-transparent sm:left-7"
      />
      <div className="absolute top-6 left-0 grid size-10 place-items-center rounded-full bg-brand text-primary-foreground shadow-[var(--shadow-glow-violet)] sm:size-14">
        <Icon className="size-5 sm:size-6" aria-hidden />
      </div>
      <Reveal>
        <div className="glass glow-hover rounded-3xl p-6 sm:p-8">{children}</div>
      </Reveal>
    </div>
  );
}

export function Education() {
  const rows = [
    ["Specialization", EDUCATION.specialization],
    ["Institution", EDUCATION.institution],
    ["University", EDUCATION.university],
  ] as const;
  return (
    <section id="education" className={section}>
      <div className={shell}>
        <SectionHeading eyebrow="Academic background" title="Education" />
        <TimelineItem Icon={GraduationCap}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
              {EDUCATION.degree}
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <CalendarDays className="size-3.5" aria-hidden />
              Class of {EDUCATION.year}
            </span>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs tracking-widest text-muted-foreground uppercase">{k}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </TimelineItem>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={section}>
      <div className={shell}>
        <SectionHeading eyebrow="Hands-on work" title="Experience" />
        <TimelineItem Icon={Briefcase}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                {EXPERIENCE.position}
              </h3>
              <p className="mt-1 font-medium text-primary">{EXPERIENCE.company}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-highlight/10 px-3 py-1 text-xs font-semibold text-highlight">
                Current
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <CalendarDays className="size-3.5" aria-hidden />
                From {EXPERIENCE.start} · {EXPERIENCE.duration}
              </span>
            </div>
          </div>
          <p className="mt-5 leading-relaxed text-muted-foreground">{EXPERIENCE.description}</p>
          <p className="mt-6 text-xs tracking-widest text-muted-foreground uppercase">
            Key areas of focus
          </p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {EXPERIENCE.focus.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </TimelineItem>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className={section}>
      <div className={shell}>
        <SectionHeading eyebrow="Toolkit" title="Technical Skills" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group, i) => {
            const Icon = iconFor(group.icon);
            return (
              <Reveal key={group.category} delay={(i % 3) * 90}>
                <div className="glass glow-hover group h-full rounded-3xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-brand-soft grid size-12 place-items-center rounded-2xl border border-primary/20 text-primary transition-colors group-hover:text-highlight">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">{group.category}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-background/40 px-3.5 py-1.5 text-sm text-foreground/90 transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className={section}>
      <div className={shell}>
        <SectionHeading eyebrow={PROFILE.title} title="Services" text={SERVICES_INTRO} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = iconFor(s.icon);
            return (
              <Reveal key={s.title} delay={(i % 4) * 80}>
                <div className="glass glow-hover group relative h-full overflow-hidden rounded-3xl p-6">
                  <span className="absolute top-5 right-5 font-display text-sm font-semibold text-muted-foreground/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand text-primary-foreground transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg leading-snug font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
