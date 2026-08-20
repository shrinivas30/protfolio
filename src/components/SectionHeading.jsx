import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center mx-auto" : ""}`}
    >
      {eyebrow && (
        <p className="font-mono text-xs md:text-sm text-cyan tracking-wider mb-3">
          {`// ${eyebrow}`}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-ink-dim text-base md:text-lg max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
