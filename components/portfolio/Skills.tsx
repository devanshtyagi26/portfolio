"use client";

import { useState } from "react";
import SectionLabel from "./SectionLabel";
import { Reveal } from "./visuals";
import { COPY, SKILLS, SkillItem } from "@/lib/data";

function SkillEntry({ item }: { item: SkillItem }) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="inline-flex items-center gap-2.5 py-1 text-sm text-foreground/85">
      {item.logo && !logoFailed ? (
        <img
          src={item.logo}
          alt=""
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 object-contain ${
            item.name === "Next.js" || item.name === "Express"
              ? "dark:brightness-0 dark:invert"
              : ""
          }`}
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[10px] font-semibold text-accent">
          {"</>"}
        </span>
      )}
      {item.name}
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-4 sm:px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          kicker={COPY.skills.kicker}
          title={COPY.skills.title}
        />
        <div data-scroll-node className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {SKILLS.map((cat, i) => (
            <Reveal
              key={cat.group}
              delay={i * 0.07}
              className="h-full"
            >
              <div className="flex h-full flex-col border-t border-border py-5">
                <h3 className="font-display min-h-8 text-xl tracking-tight sm:text-2xl">
                  {cat.group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {cat.items.map((item) => (
                    <SkillEntry key={item.name} item={item} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
