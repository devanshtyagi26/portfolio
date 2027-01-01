"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Reveal } from "./visuals";
import { PROJECTS } from "@/lib/data";
import { FaGithub } from "react-icons/fa";

function Projects() {
  const [expanded, setExpanded] = useState(false);

  const visibleProjects = expanded ? PROJECTS : PROJECTS.slice(0, 5);
  const hiddenCount = PROJECTS.length - 5;

  return (
    <section id="projects" className="scroll-mt-24 px-4 sm:px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          data-scroll-node
          kicker="Selected work"
          title="Projects from research to deployment."
          lead="A selection of work across research, machine learning, and full-stack development."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {visibleProjects.map((p, idx) => (
            <Reveal
              key={p.name}
              delay={idx * 0.05}
              className={`h-full ${idx === 0 ? "lg:col-span-2" : ""}`}
            >
              <article
                className="group flex h-full flex-col rounded-xl border border-border/70 bg-surface/20 p-5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-border hover:bg-surface/40 sm:p-6"
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="max-w-3xl">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {p.isML ? "Machine learning" : "Engineering"}
                    </div>
                    <h3 className="font-display mt-3 text-2xl leading-tight tracking-tight sm:text-3xl">
                      {p.name}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {p.blurb}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>

                <ul
                  className={`mt-6 grid gap-3 border-t border-border/70 pt-5 ${
                    idx === 0 ? "md:grid-cols-3" : ""
                  }`}
                >
                  {p.points.map((point) => (
                    <li
                      key={point}
                      className="text-xs leading-relaxed text-muted-foreground sm:text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-5 border-t border-border/70 pt-5">
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {p.demo && (
                      <a
                        href={p.demo}
                        aria-label={`Live demo of ${p.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-background hover:text-foreground"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        aria-label={`GitHub repository for ${p.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-background hover:text-foreground"
                      >
                        <FaGithub className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* View more */}
        {hiddenCount > 0 && (
          <Reveal delay={0.2}>
            <div className="mt-8 sm:mt-10 flex justify-center">
              <button
                onClick={() => setExpanded((prev) => !prev)}
                className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
                {expanded
                  ? "Show less"
                  : `View ${hiddenCount} more project${hiddenCount !== 1 ? "s" : ""}`}
              </button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export default Projects;
