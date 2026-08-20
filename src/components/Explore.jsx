import { motion } from "framer-motion";
import { BarChart3, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import { platforms } from "../data/portfolio";

const ICONS = { GitHub: GithubIcon, Kaggle: BarChart3, LinkedIn: LinkedinIcon };

export default function Explore() {
  return (
    <section className="border-t border-border py-24 md:py-32 bg-bg-raised/40">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="EXPLORE MY WORK" title="Explore My Work" />

        <div className="grid sm:grid-cols-3 gap-5">
          {platforms.map((p, i) => {
            const Icon = ICONS[p.name];
            return (
              <motion.a
                key={p.name}
                href={p.url}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group border border-border rounded-xl p-6 bg-bg-card hover:border-cyan/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <Icon size={22} className="text-cyan mb-4" />
                  <h3 className="font-display text-lg text-ink font-medium">{p.name}</h3>
                  <p className="text-sm text-ink-dim mt-2">{p.description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-dim group-hover:text-cyan transition-colors mt-6">
                  Visit <ArrowUpRight size={14} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
