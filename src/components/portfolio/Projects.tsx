import { ExternalLink, Github } from "lucide-react";

import { PROJECTS, type Project } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading } from "./Reveal";

function Art({ kind }: { kind: Project["art"] }) {
  return (
    <svg viewBox="0 0 320 160" className="size-full" preserveAspectRatio="none" aria-hidden>
      {[40, 80, 120].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} className="stroke-foreground/10" />
      ))}
      {kind === "bars" &&
        [52, 84, 66, 110, 78, 128, 96].map((h, i) => (
          <rect
            key={i}
            x={26 + i * 40}
            y={150 - h}
            width="24"
            height={h}
            rx="5"
            className={i % 2 ? "fill-violet/80" : "fill-primary/80"}
          />
        ))}
      {kind === "line" && (
        <>
          <path
            d="M10 130 L60 104 L110 116 L160 70 L210 84 L260 40 L310 26 L310 160 L10 160 Z"
            className="fill-primary/15"
          />
          <path
            d="M10 130 L60 104 L110 116 L160 70 L210 84 L260 40 L310 26"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-primary"
          />
        </>
      )}
      {kind === "donut" && (
        <g transform="translate(160 84)">
          <circle r="52" fill="none" strokeWidth="22" className="stroke-foreground/10" />
          <circle
            r="52"
            fill="none"
            strokeWidth="22"
            strokeDasharray="210 327"
            transform="rotate(-90)"
            className="stroke-violet"
          />
          <circle
            r="52"
            fill="none"
            strokeWidth="22"
            strokeDasharray="70 327"
            strokeDashoffset="-214"
            transform="rotate(-90)"
            className="stroke-highlight"
          />
        </g>
      )}
    </svg>
  );
}

function ActionLink({
  href,
  label,
  Icon,
  primary,
}: {
  href: string | null;
  label: string;
  Icon: typeof Github;
  primary?: boolean;
}) {
  const base =
    "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all";
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link coming soon"
        className={cn(base, "cursor-not-allowed border border-dashed border-border text-muted-foreground")}
      >
        <Icon className="size-4" aria-hidden />
        {label}
        <span className="text-xs font-normal">(link coming soon)</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        base,
        primary
          ? "bg-brand text-primary-foreground hover:brightness-110"
          : "border border-primary/40 text-foreground hover:border-primary hover:bg-primary/10",
      )}
    >
      <Icon className="size-4" aria-hidden />
      {label}
    </a>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article
      className={cn(
        "glass glow-hover group flex h-full flex-col overflow-hidden rounded-3xl",
        featured && "lg:flex-row",
      )}
    >
      {project.screenshots.length > 0 ? (
        <div
          className={cn(
            "bg-brand-soft grid shrink-0 content-center gap-3 border-b border-border p-3 sm:grid-cols-2",
            featured && "lg:w-[42%] lg:grid-cols-1 lg:border-r lg:border-b-0",
          )}
        >
          {project.screenshots.map((shot) => (
            <a
              key={shot.url}
              href={shot.url}
              target="_blank"
              rel="noreferrer"
              className="group/shot relative block overflow-hidden rounded-2xl border border-border"
            >
              <img
                src={shot.url}
                alt={`${project.title} dashboard: ${shot.caption}`}
                loading="lazy"
                width={1325}
                height={745}
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover/shot:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium text-foreground">
                {shot.caption}
              </span>
            </a>
          ))}
        </div>
      ) : (
        <div
          className={cn(
            "bg-brand-soft relative aspect-video shrink-0 overflow-hidden border-border",
            featured ? "border-b lg:aspect-auto lg:w-[42%] lg:border-r lg:border-b-0" : "border-b",
          )}
        >
          <div className="absolute inset-0 p-6 transition-transform duration-500 group-hover:scale-105">
            <Art kind={project.art} />
          </div>
          <span className="absolute bottom-3 left-3 rounded-full bg-background/70 px-3 py-1 text-[11px] text-muted-foreground">
            Illustration · dashboard screenshot coming soon
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-semibold text-foreground">{project.title}</h3>
        {project.subtitle ? (
          <p className="mt-1.5 text-sm font-medium text-primary">{project.subtitle}</p>
        ) : null}

        {project.overview ? (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.overview}</p>
        ) : (
          <p className="mt-4 rounded-2xl border border-dashed border-border p-4 text-sm leading-relaxed text-muted-foreground">
            Project write-up coming soon: overview, key insights and tools used will be added here.
          </p>
        )}

        {project.highlights.length > 0 ? (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h.label} className="rounded-2xl border border-border bg-background/40 p-4">
                <p className="text-sm font-semibold text-highlight">{h.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </li>
            ))}
          </ul>
        ) : null}

        {project.tools.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tools.map((t) => (
              <li
                key={t}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <ActionLink href={project.projectUrl} label="View Project" Icon={ExternalLink} primary />
          <ActionLink href={project.repoUrl} label="GitHub Repository" Icon={Github} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          text="Three analytics projects covering finance, e-commerce and customer churn."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} className={i === 0 ? "lg:col-span-2" : undefined} delay={i * 80}>
              <ProjectCard project={p} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
