"use client";

import { motion } from "framer-motion";
import { librariesAndTools } from "@/data/portfolio";

const categories: { key: keyof typeof librariesAndTools; label: string; gradient: string }[] = [
  { key: "frontend", label: "Frontend", gradient: "from-emerald-500/20 to-cyan-500/20 border-emerald-500/30" },
  { key: "backend", label: "Backend", gradient: "from-amber-500/20 to-orange-500/20 border-amber-500/30" },
  { key: "database", label: "Database", gradient: "from-blue-500/20 to-cyan-500/20 border-blue-500/30" },
  { key: "architecture", label: "Architecture", gradient: "from-violet-500/20 to-fuchsia-500/20 border-violet-500/30" },
  { key: "tools", label: "Tools", gradient: "from-slate-500/20 to-slate-400/20 border-slate-500/30" },
];

export default function LibrariesSection() {
  return (
    <div className="space-y-8">
      <p className="text-slate-500">
        Libraries, frameworks, and tools I use day to day, grouped by area.
      </p>
      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        {categories.map(({ key, label, gradient }, idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className={`rounded-2xl border bg-gradient-to-br ${gradient} p-5 backdrop-blur`}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-3 text-white/90">
              {label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {librariesAndTools[key].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-sm hover:border-cyan-500/30 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
