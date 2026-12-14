import { Download } from "lucide-react";
import { toast } from "sonner";

import { PROFILE } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow-violet)] transition-transform duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";
export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10 hover:shadow-[var(--shadow-glow)] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";

export function ResumeButton({
  className,
  label = "Download Resume",
}: {
  className?: string;
  label?: string;
}) {
  if (PROFILE.resumeUrl) {
    return (
      <a href={PROFILE.resumeUrl} download target="_blank" rel="noreferrer" className={className}>
        <Download className="size-4" aria-hidden />
        {label}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={cn(className)}
      onClick={() =>
        toast("Resume coming soon", {
          description: "The resume file hasn't been added yet. Please reach out by email meanwhile.",
        })
      }
    >
      <Download className="size-4" aria-hidden />
      {label}
    </button>
  );
}
