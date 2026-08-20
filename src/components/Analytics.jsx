import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { analyticsCapabilities } from "../data/portfolio";

function BarPlaceholder() {
  const bars = [40, 70, 55, 90, 65, 48, 78];
  return (
    <svg viewBox="0 0 280 120" className="w-full h-28">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 40 + 6}
          y={120 - h}
          width="24"
          height={h}
          rx="3"
          fill={i === 3 ? "#2fe0d9" : "#33404f"}
        />
      ))}
    </svg>
  );
}

function LinePlaceholder() {
  return (
    <svg viewBox="0 0 280 120" className="w-full h-28">
      <polyline
        points="0,90 40,70 80,80 120,40 160,55 200,20 240,35 280,10"
        fill="none"
        stroke="#4c7eff"
        strokeWidth="2"
      />
      <polyline
        points="0,90 40,70 80,80 120,40 160,55 200,20 240,35 280,10"
        fill="none"
        stroke="url(#lineGlow)"
        strokeWidth="2"
      />
      <defs>
        <linearGradient id="lineGlow" x1="0" x2="1">
          <stop offset="0%" stopColor="#4c7eff" />
          <stop offset="100%" stopColor="#2fe0d9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DonutPlaceholder() {
  return (
    <svg viewBox="0 0 120 120" className="w-28 h-28 mx-auto">
      <circle cx="60" cy="60" r="46" fill="none" stroke="#1e2530" strokeWidth="14" />
      <circle
        cx="60"
        cy="60"
        r="46"
        fill="none"
        stroke="#2fe0d9"
        strokeWidth="14"
        strokeDasharray="289"
        strokeDashoffset="95"
        strokeLinecap="round"
        transform="rotate(-90 60 60)"
      />
    </svg>
  );
}

const CARDS = [
  { title: "Monthly KPI Trend", body: <BarPlaceholder />, note: "Placeholder — replace with a real dashboard export." },
  { title: "Growth Trajectory", body: <LinePlaceholder />, note: "Placeholder — replace with a real dashboard export." },
  { title: "Segment Breakdown", body: <DonutPlaceholder />, note: "Placeholder — replace with a real dashboard export." },
];

export default function Analytics() {
  return (
    <section id="analytics" className="border-t border-border py-24 md:py-32 bg-bg-raised/40">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="DATA → INSIGHT → DECISION"
          title="Data → Insight → Decision"
          description="Example dashboard visualizations — swap these for real exports from your analytics work."
        />

        <div className="flex flex-wrap gap-2 mb-10">
          {analyticsCapabilities.map((cap) => (
            <span key={cap} className="font-mono text-xs text-ink-dim border border-border rounded-full px-3 py-1.5">
              {cap}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border border-border rounded-xl bg-bg-card overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-border">
                <span className="font-mono text-[11px] tracking-widest text-ink-dim uppercase">
                  {card.title}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan pulse-node" />
              </div>
              <div className="p-5">{card.body}</div>
              <div className="px-5 pb-4">
                <p className="text-[11px] text-ink-faint italic">{card.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
