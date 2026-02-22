"use client";

import { useRef, useCallback, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

const designSnippets = [
  { label: "Wireframes", icon: "◇" },
  { label: "UI / UX", icon: "▣" },
  { label: "Design systems", icon: "◎" },
  { label: "Figma · Xd", icon: "◆" },
];

const codeSnippets = [
  "<React />",
  "Node.js",
  "Angular",
  "Next.js",
  "NestJS",
  "MongoDB",
  "PostgreSQL",
  "TypeScript",
];

const journeySteps = [
  { label: "Designer", sub: "Graphic & UX" },
  { label: "Frontend", sub: "UI → Code" },
  { label: "Full-Stack", sub: "End to end" },
];

const TILT_STRENGTH = 8;
const PERSPECTIVE = 1000;

export default function DesignToCodeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const rafRef = useRef<number>(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const x = (e.clientX - rect.left) / width;
      const y = (e.clientY - rect.top) / height;
      const normalizedX = x * 2 - 1;
      const normalizedY = y * 2 - 1;
      mouseX.set(normalizedX);
      mouseY.set(normalizedY);

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setSpotlight({ x: x * 100, y: y * 100 });
      });
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight({ x: 50, y: 50 });
  }, [mouseX, mouseY]);

  const rotateYLeft = useTransform(mouseX, [-1, 1], [TILT_STRENGTH, -TILT_STRENGTH]);
  const rotateXLeft = useTransform(mouseY, [-1, 1], [-TILT_STRENGTH * 0.6, TILT_STRENGTH * 0.6]);
  const rotateYRight = useTransform(mouseX, [-1, 1], [-TILT_STRENGTH, TILT_STRENGTH]);
  const rotateXRight = useTransform(mouseY, [-1, 1], [-TILT_STRENGTH * 0.6, TILT_STRENGTH * 0.6]);

  return (
    <section
      ref={sectionRef}
      id="design-to-code"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col justify-center py-20 md:py-28 overflow-hidden"
    >
      {/* Cursor-follow spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 400px at ${spotlight.x}% ${spotlight.y}%, rgba(34,211,238,0.25) 0%, transparent 50%)`,
        }}
      />

      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-center text-slate-500 text-sm uppercase tracking-[0.2em] mb-12"
      >
        Design → Code
      </motion.p>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 items-stretch">
          {/* Left: Designer - tilt on mouse */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              rotateX: rotateXLeft,
              rotateY: rotateYLeft,
              transformPerspective: PERSPECTIVE,
            }}
            className="relative rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/5 p-8 md:p-10 overflow-hidden transition-shadow duration-300 hover:border-violet-500/40 hover:shadow-[0_0_40px_-10px_rgba(167,139,250,0.3)]"
          >
            {/* Decorative design elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-6 right-6 w-24 h-24 rounded-full border border-violet-500/20 opacity-60" />
              <div className="absolute top-12 right-12 w-16 h-16 rounded-full border border-fuchsia-500/20 opacity-40" />
              <div className="absolute bottom-8 left-8 w-32 h-20 border border-violet-500/15 rounded-lg opacity-50" />
              <svg className="absolute bottom-6 right-6 w-24 h-24 text-violet-500/10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <div className="absolute top-8 left-8 flex gap-1.5">
                {["#a78bfa", "#22d3ee", "#d946ef", "#f472b6"].map((c, i) => (
                  <motion.div
                    key={c}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                    whileHover={{ scale: 1.4 }}
                    className="w-3 h-3 rounded-full border border-white/10 cursor-default"
                    style={{ backgroundColor: c, opacity: 0.4 }}
                  />
                ))}
              </div>
            </div>
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                designer
              </h2>
              <p className="text-slate-400 text-sm md:text-base mb-8 max-w-xs">
                Graphic & UX designer. Wireframes, design systems, and pixel-perfect UI.
              </p>
              <div className="flex flex-wrap gap-2">
                {designSnippets.map((item, i) => (
                  <motion.span
                    key={item.label}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    whileHover={{ scale: 1.08, borderColor: "rgba(167,139,250,0.5)" }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-violet-500/20 text-violet-300/90 text-xs font-medium cursor-default transition-colors"
                  >
                    <span className="text-violet-400">{item.icon}</span>
                    {item.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Center: Journey path - desktop vertical, mobile horizontal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-8 relative"
          >
            <div className="hidden lg:flex flex-col items-center w-full relative">
            <div className="absolute inset-0 flex justify-center">
              <div className="w-px h-full bg-gradient-to-b from-violet-500/30 via-cyan-500/50 to-violet-500/30" />
            </div>
            <div className="flex flex-col items-center gap-0 relative z-10">
              {journeySteps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i }}
                  whileHover={{ scale: 1.15 }}
                  className="flex flex-col items-center py-3 cursor-default group"
                >
                  <motion.span
                    className="w-3 h-3 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 border-2 border-[#0a0a0f] shadow-glow-cyan group-hover:shadow-[0_0_20px_2px_rgba(34,211,238,0.5)] transition-shadow duration-300"
                    whileHover={{ scale: 1.4 }}
                  />
                  <span className="text-xs font-bold text-white/90 uppercase tracking-wider mt-2">
                    {step.label}
                  </span>
                  <span className="text-[10px] text-slate-500">{step.sub}</span>
                </motion.div>
              ))}
            </div>
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="mt-2 text-cyan-400/80 text-xs font-medium"
            >
              ↓ my path
            </motion.div>
            </div>
            {/* Mobile: journey horizontal */}
            <div className="lg:hidden flex justify-center gap-4 py-4">
            {journeySteps.map((step, i) => (
              <span key={step.label} className="text-xs text-slate-500">
                {step.label}
                {i < journeySteps.length - 1 && " → "}
              </span>
            ))}
            </div>
          </motion.div>

          {/* Right: Developer - tilt on mouse */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              rotateX: rotateXRight,
              rotateY: rotateYRight,
              transformPerspective: PERSPECTIVE,
            }}
            className="relative rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-cyan-900/5 p-8 md:p-10 overflow-hidden transition-shadow duration-300 hover:border-cyan-500/40 hover:shadow-[0_0_40px_-10px_rgba(34,211,238,0.25)]"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <pre className="absolute top-6 right-6 left-6 font-mono text-[9px] md:text-[10px] text-cyan-400/15 leading-relaxed select-none">
                {`function buildApp() {
  return (
    <App>
      <Frontend />
      <Backend />
      <DB />
    </App>
  );
}`}
              </pre>
            </div>
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 font-mono">
                &lt;developer&gt;
              </h2>
              <p className="text-slate-400 text-sm md:text-base mb-8 max-w-xs">
                Frontend & full-stack. React, Angular, Node, Next, Nest. Clean, scalable code.
              </p>
              <div className="flex flex-wrap gap-2">
                {codeSnippets.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    whileHover={{ scale: 1.08, borderColor: "rgba(34,211,238,0.5)" }}
                    className="inline-block px-2.5 py-1 rounded bg-white/5 border border-cyan-500/20 font-mono text-cyan-300/90 text-xs cursor-default transition-colors"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 text-slate-500 text-sm max-w-md mx-auto"
        >
          From pixels to production — I own the full loop: design, frontend, backend & database.
        </motion.p>
      </div>
    </section>
  );
}
