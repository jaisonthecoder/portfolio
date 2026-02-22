"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";

type Project = (typeof projects)[0];

export function ProjectCards({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const link = project.link?.startsWith("http") ? project.link : "#";
  const external = link.startsWith("http");

  return (
    <motion.a
      href={link}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`block group relative p-6 rounded-2xl border overflow-hidden transition-all duration-300 ${
        featured
          ? "border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 hover:border-cyan-400/50 hover:shadow-glow-cyan"
          : "border-white/10 bg-white/5 hover:border-cyan-500/30 hover:bg-white/[0.08] glow-border"
      }`}
    >
      {featured && (
        <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider text-cyan-400 font-semibold">
          Featured
        </span>
      )}
      <h3 className="font-semibold text-white text-lg mb-2 group-hover:text-cyan-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-400"
          >
            {t}
          </span>
        ))}
      </div>
      {external && (
        <span className="absolute bottom-4 right-4 text-slate-500 group-hover:text-cyan-400 transition-colors">
          ↗
        </span>
      )}
    </motion.a>
  );
}
