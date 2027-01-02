import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./visuals";
import { CONTACT_EMAIL, CONTACT_LINKS, COPY } from "@/lib/data";

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-4 sm:px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Kicker */}
        <Reveal>
          <div
            data-scroll-node
            className="font-mono text-xs uppercase tracking-[0.25em] text-accent"
          >
            {COPY.contact.kicker}
          </div>
        </Reveal>

        {/* Heading + CTA: stacked on mobile, side-by-side on md */}
        <div className="mt-5 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
          <Reveal delay={0.05}>
            <h2 className="font-display text-balance text-4xl leading-[1.02] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {COPY.contact.title}
              <br className="hidden sm:block" />
              {COPY.contact.titleSecondLine}
            </h2>
            <p className="mt-4 sm:mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-muted-foreground">
              {COPY.contact.description}
            </p>
          </Reveal>

          {/* Primary CTA */}
          <Reveal delay={0.1}>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              {COPY.contact.emailCta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        {/* Divider */}
        <Reveal delay={0.14}>
          <div className="my-10 h-px bg-border/60" />
        </Reveal>

        {/* Link cards */}
        <Reveal delay={0.18}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_LINKS.map((l) => {
              const Icon = l.icon;
              return (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-6 border-t border-border py-5 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {l.label}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm font-medium text-foreground">
                      {l.value}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
