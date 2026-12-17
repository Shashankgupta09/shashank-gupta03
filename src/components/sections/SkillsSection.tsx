"use client";

import React from "react";
import { BrainCircuit, Code2, Cpu, Layers, Wrench } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent, SkillGroup } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

function GroupIcon({ name }: { name: SkillGroup["iconName"] }) {
  const props = { className: "h-4 w-4 text-accent-solid", "aria-hidden": true as const };
  switch (name) {
    case "code":
      return <Code2 {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "brain":
      return <BrainCircuit {...props} />;
    case "wrench":
      return <Wrench {...props} />;
    case "cpu":
      return <Cpu {...props} />;
  }
}

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-secondary">
            {siteContent.skills.eyebrow}
          </p>
          <h2 id="skills-heading" className="text-section-title mt-3 font-semibold text-ink">
            {siteContent.skills.heading}{" "}
            <span className="font-serif italic font-normal gradient-accent-text">
              {siteContent.skills.headingAccent}
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteContent.skills.groups.map((group, groupIndex) => (
            <Reveal
              key={group.category}
              delay={groupIndex * 0.06}
              className="rounded-3xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-canvas">
                  <GroupIcon name={group.iconName} />
                </span>
                <h3 className="text-base font-semibold text-ink">{group.category}</h3>
              </div>

              <motion.ul
                initial={prefersReduced ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: prefersReduced ? 0 : 0.04,
                    },
                  },
                }}
                className="mt-5 flex flex-wrap gap-2"
              >
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 10 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                            },
                          }
                    }
                    className="rounded-full border border-border-subtle bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-border-strong sm:text-[13px]"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
