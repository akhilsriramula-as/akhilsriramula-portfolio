import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, CircleCheck, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { contactSchema } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import { CONTACT_INTRO, PROFILE } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { SocialLinks } from "./Hero";
import { Reveal, SectionHeading } from "./Reveal";
import { btnPrimary } from "./ResumeButton";

type Fields = { name: string; email: string; subject: string; message: string };
const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

const inputCls =
  "w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-ring/30";

function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);
  const submit = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues(EMPTY);
        toast.success("Message sent. Thank you for reaching out!");
      } else {
        toast.error("Your message could not be sent. Please try again or email me directly.");
      }
    },
    onError: () =>
      toast.error("Your message could not be sent. Please try again or email me directly."),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse({ ...values, trap });
    if (!parsed.success) {
      const next: Partial<Record<keyof Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(false);
    mutation.mutate({ data: parsed.data });
  };

  const field = (key: keyof Fields, label: string, type = "text", placeholder = "") => (
    <div>
      <label htmlFor={`contact-${key}`} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      {key === "message" ? (
        <textarea
          id={`contact-${key}`}
          rows={5}
          maxLength={2000}
          placeholder={placeholder}
          value={values[key]}
          onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
          aria-invalid={errors[key] ? true : undefined}
          aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
          className={cn(inputCls, "resize-y")}
        />
      ) : (
        <input
          id={`contact-${key}`}
          type={type}
          maxLength={key === "email" ? 255 : 150}
          placeholder={placeholder}
          autoComplete={key === "name" ? "name" : key === "email" ? "email" : "off"}
          value={values[key]}
          onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
          aria-invalid={errors[key] ? true : undefined}
          aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
          className={inputCls}
        />
      )}
      {errors[key] ? (
        <p id={`contact-${key}-error`} className="mt-1.5 text-xs text-destructive">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
      <h3 className="text-xl font-semibold text-foreground">Send a message</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {field("name", "Name", "text", "Your name")}
        {field("email", "Email", "email", "you@company.com")}
      </div>
      <div className="mt-5 space-y-5">
        {field("subject", "Subject", "text", "What is this about?")}
        {field("message", "Message", "text", "Write your message here")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Company website
          <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>
      <button type="submit" disabled={mutation.isPending} className={cn(btnPrimary, "mt-7 w-full disabled:opacity-60")}>
        <Send className="size-4" aria-hidden />
        {mutation.isPending ? "Sending..." : "Send Message"}
      </button>
      {sent ? (
        <p role="status" className="mt-4 flex items-center gap-2 text-sm text-highlight">
          <CircleCheck className="size-4" aria-hidden />
          Your message has been sent.
        </p>
      ) : null}
    </form>
  );
}

export function Contact() {
  const items = [
    { Icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { Icon: Phone, label: "Phone", value: PROFILE.phoneDisplay, href: PROFILE.phoneHref },
    { Icon: Linkedin, label: "Connect on LinkedIn", value: "linkedin.com/in/akhilsriramula", href: PROFILE.linkedin },
    { Icon: Github, label: "GitHub", value: "github.com/akhilsriramula-as", href: PROFILE.github },
  ];
  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Get in touch" title="Let's Connect" text={CONTACT_INTRO} />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="h-full rounded-3xl bg-brand p-px shadow-[var(--shadow-glow-violet)]">
              <div className="h-full rounded-3xl bg-surface p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-foreground">{PROFILE.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{PROFILE.headline}</p>
                <ul className="mt-7 space-y-3">
                  {items.map(({ Icon, label, value, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border p-3.5 transition-colors hover:border-primary/60 hover:bg-primary/5"
                      >
                        <span
                          className={cn(
                            "bg-brand-soft grid size-11 shrink-0 place-items-center rounded-xl text-primary transition-colors duration-300",
                            Icon === Linkedin && "group-hover:bg-linkedin group-hover:text-white",
                          )}
                        >
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                            {label}
                          </span>
                          <span className="block truncate text-sm font-medium text-foreground group-hover:text-primary">
                            {value}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 text-center md:px-8">
        <p className="font-display text-2xl font-bold text-foreground">{PROFILE.name}</p>
        <p className="text-sm text-primary">{PROFILE.headline}</p>
        <p className="max-w-md text-base text-muted-foreground italic">"{PROFILE.tagline}"</p>
        <SocialLinks className="mt-2" />
        <p className="mt-4 text-xs text-muted-foreground">
          © 2026 Sriramula Akhil. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-brand text-primary-foreground shadow-[var(--shadow-glow-violet)] transition-transform hover:-translate-y-1"
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
