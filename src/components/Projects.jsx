import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/portfolio";

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="border-t border-border py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects"
          description="A closer look at the systems I've designed, from model to deployment."
        />

        <div className="space-y-5">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className="group relative border border-border rounded-2xl bg-bg-card overflow-hidden hover:border-border-strong transition-colors"
            >
              <button
                onClick={() => setActive(project)}
                className="w-full text-left p-6 md:p-10 grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-10 items-start"
              >
                <span className="font-mono text-4xl md:text-5xl text-ink-faint/70 group-hover:text-cyan/60 transition-colors">
                  {project.index}
                </span>

                <div>
                  <p className="font-mono text-[11px] tracking-widest text-cyan uppercase mb-2">
                    {project.tag}
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-ink mb-3">
                    {project.name}
                  </h3>
                  <p className="text-ink-dim text-sm md:text-base max-w-2xl mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] text-ink-faint border border-border rounded-md px-2.5 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {project.stats.length > 0 && (
                    <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg">
                      {project.stats.map((s) => (
                        <div key={s.label}>
                          <div className="font-mono text-xl md:text-2xl text-cyan">{s.value}</div>
                          <div className="text-[11px] text-ink-faint uppercase tracking-wide mt-1">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex md:flex-col gap-3 items-start">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-dim group-hover:text-cyan transition-colors">
                    View Project <ArrowUpRight size={14} />
                  </span>
                  {project.github && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-faint">
                      <GithubIcon size={14} /> GitHub
                    </span>
                  )}
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
