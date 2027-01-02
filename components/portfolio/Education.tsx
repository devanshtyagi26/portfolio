import SectionLabel from "./SectionLabel";
import { Reveal } from "./visuals";
import { COPY, EDUCATION } from "@/lib/data";

function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-4 sm:px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          kicker={COPY.education.kicker}
          title={COPY.education.title}
        />

        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          {/* Degree card */}
          <Reveal>
            <div className="h-full border-y border-border py-6 sm:py-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    {EDUCATION.period.start} – {EDUCATION.period.end}
                  </div>
                  <h3 className="font-display mt-3 text-2xl sm:text-3xl tracking-tight">
                    {EDUCATION.college}
                  </h3>
                  <div className="mt-0.5 text-sm sm:text-base text-muted-foreground">
                    {EDUCATION.university}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {EDUCATION.degree} {EDUCATION.field}
                  </div>
                </div>

                {/* CGPA badge */}
                <div className="border-l border-border px-4 sm:px-5 py-3 text-right">
                  <div className="font-display text-2xl sm:text-3xl tracking-tight">
                    {EDUCATION.cgpa}
                  </div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {EDUCATION.cgpaLabel}
                  </div>
                  <div className="mt-1.5 text-[10px] text-accent">
                    {EDUCATION.distinction}
                  </div>
                </div>
              </div>

              <div className="my-6 h-px bg-border/60" />

              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {COPY.education.courseworkLabel}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {EDUCATION.coursework.map((c) => (
                  <span
                    key={c}
                    className="rounded-lg border border-border bg-background px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs text-foreground/80"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* School score cards */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-row md:flex-col gap-4">
              {EDUCATION.schoolResults.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-1 flex-col justify-between border-t border-border py-5"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {item.note}
                  </div>
                  <div>
                    <div className="font-display text-3xl sm:text-4xl tracking-tight">
                      {item.score}
                    </div>
                    <div
                      data-scroll-node
                      className="mt-1 text-sm text-muted-foreground"
                    >
                      {item.label} · {item.board}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Education;
