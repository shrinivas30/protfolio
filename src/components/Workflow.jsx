import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { workflow } from "../data/portfolio";

export default function Workflow() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="HOW I BUILD" title="How I Build" />

        <div className="grid md:grid-cols-5 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {workflow.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-bg-card p-6 md:p-7 group"
            >
              <span className="font-mono text-2xl text-ink-faint group-hover:text-cyan transition-colors">
                {step.step}
              </span>
              <h3 className="font-display text-lg text-ink font-medium mt-4">{step.title}</h3>
              <p className="text-sm text-ink-dim mt-2">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
