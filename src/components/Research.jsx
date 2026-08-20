import SectionHeading from "./SectionHeading";
import { research } from "../data/portfolio";

const ROWS = [
  { label: "Research Problem", value: research.problem },
  { label: "Dataset", value: research.dataset },
  { label: "Methodology", value: research.methodology },
  { label: "ML Approach", value: research.approach },
  { label: "Evaluation", value: research.evaluation },
  { label: "Findings", value: research.findings },
];

export default function Research() {
  return (
    <section id="research" className="border-t border-border py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="RESEARCH & EXPERIMENTATION"
          title="Research & Experimentation"
          description="A structured record of ongoing research work — fill in as findings develop."
        />

        <div className="border border-border rounded-2xl overflow-hidden">
          {ROWS.map((row, i) => (
            <div
              key={row.label}
              className={`grid sm:grid-cols-[220px_1fr] gap-2 sm:gap-8 px-6 md:px-8 py-6 ${
                i !== ROWS.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <span className="font-mono text-[11px] tracking-widest text-cyan uppercase pt-0.5">
                {row.label}
              </span>
              <span className="text-ink-dim text-sm md:text-base">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
