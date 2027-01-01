import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { Reveal, NeuralVisual } from "./visuals";
import { ACHIEVEMENTS, TagVariant } from "@/lib/data";
import image from "../../public/profile.jpg";

function Hero() {
  const tagStyles: Record<TagVariant, string> = {
    info: "border-l-2 border-blue-500 pl-2 text-blue-700 dark:text-blue-300",
    warning:
      "border-l-2 border-amber-500 pl-2 text-amber-700 dark:text-amber-300",
    success:
      "border-l-2 border-green-500 pl-2 text-green-700 dark:text-green-300",
  };

  return (
    <section
      id="top"
      className="relative scroll-mt-24 px-4 sm:px-6 pt-20 pb-8 md:pt-24 md:pb-10"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:gap-10 lg:grid-cols-[1.15fr_1fr]">
        {/* Left: Text content */}
        <div>
          <Reveal>
            <div
              data-scroll-node
              className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              <span className="h-px w-8 bg-accent" />
              Available for AI/ML & Research · 2027
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display mt-4 text-balance text-5xl leading-[0.92] tracking-tight sm:text-6xl md:text-7xl lg:text-[6rem]">
              Devansh
              <br />
              Tyagi<span className="text-accent">.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="font-display mt-4 max-w-xl text-balance text-xl italic text-muted-foreground sm:text-2xl md:text-3xl">
              I build machine learning systems and study how they behave.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Final-year CS student working in AI/ML, full-stack engineering,
              and computational research. I build and test machine learning
              systems on real datasets.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-[transform,color,background-color] duration-200 ease-out hover:scale-[1.02] hover:bg-foreground/90 active:scale-[0.98]"
              >
                View projects <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="/Devansh_Tyagi_Resume.pdf"
                download="Devansh_Tyagi_Resume.pdf"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-[transform,color,background-color,border-color] duration-200 ease-out hover:scale-[1.02] hover:border-foreground/30 hover:bg-surface active:scale-[0.98]"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Contact me <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right: portrait */}
        <Reveal
          delay={0.15}
          className="flex justify-center items-center relative h-64 sm:h-72 lg:h-96 lg:scale-150"
        >
          <div className="group absolute z-10 h-32 w-32 sm:h-40 sm:w-40 lg:h-52 lg:w-52">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-full border border-foreground/15 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"
            />
            <img
              src={image.src}
              alt="Profile picture of Devansh Tyagi"
              className="relative h-full w-full rounded-full border border-foreground/15 object-cover"
            />
          </div>
          {/* <NeuralVisual /> */}
        </Reveal>
      </div>

      {/* Achievement Highlights */}
      <div className="mx-auto mt-8 max-w-6xl grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4">
        {ACHIEVEMENTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col gap-2 border-t border-border py-3 md:py-4"
            >
              <Icon className="h-4 w-4 text-accent" />
              <div className="flex-1">
                <p className="text-xs md:text-sm font-medium text-foreground leading-snug">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] md:text-xs text-muted-foreground leading-snug">
                  {item.subtitle}
                </p>
              </div>
              {item.tag && (
                <span
                  className={`shrink-0 w-fit text-[9px] md:text-[10px] uppercase tracking-[0.08em] ${tagStyles[item.tagVariant]}`}
                >
                  {item.tag}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Hero;
