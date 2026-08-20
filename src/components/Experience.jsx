import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { timeline } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border py-24 md:py-32 bg-bg-raised/40">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="INTERNSHIPS & ACHIEVEMENTS" title="Internships & Achievements" />

        <div className="relative pl-6 md:pl-8">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />
          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title + i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-[27px] md:-left-[35px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan ring-4 ring-bg" />
                <p className="font-mono text-[11px] tracking-widest text-cyan uppercase mb-1.5">
                  {item.date} · {item.type}
                </p>
                <h3 className="font-display text-lg md:text-xl text-ink font-medium">{item.title}</h3>
                <p className="text-sm text-ink-dim mt-0.5">{item.org}</p>
                <p className="text-sm md:text-base text-ink-dim mt-2 max-w-xl">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
