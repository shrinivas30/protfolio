import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { GithubIcon } from "./icons";

function Field({ label, children }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-widest text-cyan uppercase mb-2">{label}</p>
      <div className="text-ink-dim text-sm md:text-base leading-relaxed">{children}</div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const d = project.detail;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] flex items-end md:items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full md:max-w-3xl max-h-[88vh] overflow-y-auto bg-bg-card border border-border-strong rounded-t-2xl md:rounded-2xl p-6 md:p-10"
      >
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-cyan uppercase mb-2">{project.tag}</p>
            <h3 id="project-modal-title" className="font-display text-2xl md:text-3xl font-medium text-ink">
              {project.name}
            </h3>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 w-9 h-9 flex items-center justify-center rounded-md border border-border text-ink-dim hover:text-cyan hover:border-cyan transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-8">
          <Field label="Problem">{d.problem}</Field>
          <Field label="Approach">{d.approach}</Field>

          <Field label="Technology">
            <div className="flex flex-wrap gap-2">
              {d.technology.map((t) => (
                <span key={t} className="font-mono text-[11px] border border-border rounded-md px-2.5 py-1">
                  {t}
                </span>
              ))}
            </div>
          </Field>

          {d.architecture.length > 0 && (
            <Field label="Architecture">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink">
                {d.architecture.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="border border-border rounded-md px-3 py-1.5 bg-bg-raised">{step}</span>
                    {i < d.architecture.length - 1 && <ArrowRight size={14} className="text-ink-faint" />}
                  </div>
                ))}
              </div>
            </Field>
          )}

          <Field label="Model">{d.model}</Field>

          {project.stats.length > 0 && (
            <Field label="Results">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-3">
                {project.stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-mono text-xl text-cyan">{s.value}</div>
                    <div className="text-[11px] text-ink-faint uppercase tracking-wide mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
              <p>{d.results}</p>
            </Field>
          )}
          {project.stats.length === 0 && <Field label="Results">{d.results}</Field>}

          <Field label="Key Insights">{d.insights}</Field>

          <Field label="GitHub">
            <a
              href={project.github}
              className="inline-flex items-center gap-1.5 text-ink hover:text-cyan transition-colors"
            >
              <GithubIcon size={16} /> {project.github}
            </a>
          </Field>
        </div>
      </motion.div>
    </motion.div>
  );
}
