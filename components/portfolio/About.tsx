import SectionLabel from "./SectionLabel";
import { Reveal } from "./visuals";
import { TIMELINE } from "@/lib/data";

function About() {
  return (
    <section id="about" className="scroll-mt-24 px-4 sm:px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl flex flex-col gap-12 lg:flex-row lg:gap-16">
        {/* Left: text */}
        <div className="flex-1 min-w-0">
          <SectionLabel
            kicker="About"
            title="I build and study machine learning systems."
          />
          <Reveal>
            <p className="max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg">
              A curiosity-driven engineer becoming a researcher. The
              questions I cared about stopped being about features and
              started being about why models behave the way they do.
            </p>
          </Reveal>
        </div>

        {/* Right: timeline */}
        <Reveal delay={0.1} className="flex-shrink-0">
          <ol
            data-scroll-node
            className="relative space-y-6 border-l border-border pl-6"
          >
            {TIMELINE.map((t) => (
              <li key={t.title} className="relative">
                <span className="absolute -left-7 top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-accent bg-background">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                </span>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.year}
                </div>
                <div className="mt-1 text-sm sm:text-base font-medium text-foreground">
                  {t.title}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {t.detail}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
