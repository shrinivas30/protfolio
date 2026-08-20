import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "../data/portfolio";

const NODES = [
  { x: 60, y: 90 }, { x: 180, y: 40 }, { x: 300, y: 120 }, { x: 420, y: 55 },
  { x: 520, y: 140 }, { x: 140, y: 220 }, { x: 300, y: 260 }, { x: 460, y: 230 },
  { x: 90, y: 340 }, { x: 250, y: 380 }, { x: 400, y: 350 }, { x: 540, y: 300 },
];

const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 5], [5, 6], [2, 6], [6, 7], [3, 7],
  [5, 8], [6, 9], [7, 10], [4, 10], [8, 9], [9, 10], [10, 11], [7, 11],
];

function NetworkGraphic() {
  return (
    <svg
      viewBox="0 0 600 420"
      className="w-full h-full opacity-70"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2fe0d9" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#2fe0d9" stopOpacity="0" />
        </radialGradient>
      </defs>
      {EDGES.map(([a, b], i) => (
        <line
          key={i}
          x1={NODES[a].x}
          y1={NODES[a].y}
          x2={NODES[b].x}
          y2={NODES[b].y}
          stroke="#33404f"
          strokeWidth="1"
          className="dash-flow"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
      {NODES.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="14" fill="url(#nodeGlow)" opacity="0.5" />
          <circle
            cx={n.x}
            cy={n.y}
            r={i % 3 === 0 ? 4 : 3}
            fill={i % 4 === 0 ? "#2fe0d9" : "#4c7eff"}
            className="pulse-node"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden grain-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg to-bg-raised" />
      <div className="absolute right-0 top-0 w-full md:w-3/5 h-full pointer-events-none">
        <NetworkGraphic />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent md:via-bg/40" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-20 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs md:text-sm text-cyan tracking-wider mb-6"
        >
          {"// STATUS: OPEN TO OPPORTUNITIES"}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="font-display font-medium tracking-tight text-ink leading-[0.95]"
        >
          <span className="block text-5xl sm:text-6xl md:text-7xl">{profile.name}</span>
          <span className="block text-2xl sm:text-3xl md:text-4xl mt-3 text-ink-dim font-normal tracking-widest">
            {profile.role.toUpperCase()}
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-8 max-w-xl text-xl md:text-2xl text-gradient font-display font-medium leading-snug"
        >
          {profile.headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-5 max-w-lg text-ink-dim text-base md:text-lg"
        >
          {profile.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-cyan text-[#04140f] font-medium px-6 py-3 rounded-md hover:bg-[#4eefe8] transition-colors"
          >
            View My Work <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-border-strong text-ink px-6 py-3 rounded-md hover:border-cyan hover:text-cyan transition-colors"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 flex items-center gap-6 font-mono text-xs text-ink-faint"
        >
          <a href={profile.links.github} className="flex items-center gap-1.5 hover:text-cyan transition-colors">
            <GithubIcon size={14} /> GitHub
          </a>
          <a href={profile.links.linkedin} className="flex items-center gap-1.5 hover:text-cyan transition-colors">
            <LinkedinIcon size={14} /> LinkedIn
          </a>
          <a href={profile.links.kaggle} className="flex items-center gap-1.5 hover:text-cyan transition-colors">
            <BarChart3 size={14} /> Kaggle
          </a>
          <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 hover:text-cyan transition-colors">
            <Mail size={14} /> Email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
