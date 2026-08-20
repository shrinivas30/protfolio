import { motion } from "framer-motion";
import { about } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="border-t border-border py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-5 gap-12 md:gap-16">
        <div className="md:col-span-3">
          <p className="font-mono text-xs md:text-sm text-cyan tracking-wider mb-3">{"// ABOUT ME"}</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-6">
            Working at the intersection of data and decisions.
          </h2>
          <p className="text-ink-dim text-base md:text-lg leading-relaxed max-w-xl">{about.intro}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {about.interests.map((item) => (
              <span
                key={item}
                className="font-mono text-xs text-ink-dim border border-border rounded-full px-3 py-1.5"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="mt-8 font-display text-lg md:text-xl text-ink border-l-2 border-cyan pl-4">
            {about.emphasis}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2"
        >
          <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] text-ink-faint">profile.json</span>
            </div>
            <dl className="p-6 space-y-6">
              {about.panel.map((row) => (
                <div key={row.label}>
                  <dt className="font-mono text-[11px] tracking-widest text-cyan uppercase">{row.label}</dt>
                  <dd className="mt-1.5 text-ink text-sm md:text-base">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
