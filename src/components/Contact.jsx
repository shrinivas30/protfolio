import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "../data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="border-t border-border py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs md:text-sm text-cyan tracking-wider mb-4">{"// CONTACT"}</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-5">
            Let's build something intelligent.
          </h2>
          <p className="text-ink-dim text-base md:text-lg max-w-md mb-10">
            Open to internships, research opportunities and collaborations in AI, Data Science and Machine
            Learning.
          </p>

          <ul className="space-y-4 font-mono text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-ink-dim hover:text-cyan transition-colors">
                <Mail size={16} /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.links.github} className="flex items-center gap-3 text-ink-dim hover:text-cyan transition-colors">
                <GithubIcon size={16} /> {profile.links.github}
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} className="flex items-center gap-3 text-ink-dim hover:text-cyan transition-colors">
                <LinkedinIcon size={16} /> {profile.links.linkedin}
              </a>
            </li>
            <li>
              <a href={profile.links.kaggle} className="flex items-center gap-3 text-ink-dim hover:text-cyan transition-colors">
                <BarChart3 size={16} /> {profile.links.kaggle}
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label htmlFor="name" className="font-mono text-[11px] tracking-widest text-ink-dim uppercase">
              Name
            </label>
            <input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-2 w-full bg-bg-card border border-border rounded-md px-4 py-3 text-ink text-sm focus:border-cyan outline-none transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="font-mono text-[11px] tracking-widest text-ink-dim uppercase">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-2 w-full bg-bg-card border border-border rounded-md px-4 py-3 text-ink text-sm focus:border-cyan outline-none transition-colors"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-mono text-[11px] tracking-widest text-ink-dim uppercase">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-2 w-full bg-bg-card border border-border rounded-md px-4 py-3 text-ink text-sm focus:border-cyan outline-none transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-cyan text-[#04140f] font-medium px-6 py-3 rounded-md hover:bg-[#4eefe8] transition-colors"
          >
            Send Message <Send size={16} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
