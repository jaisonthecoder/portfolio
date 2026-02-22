"use client";

import { motion } from "framer-motion";

const defaultUp = { opacity: 0, y: 24 };
const defaultVisible = { opacity: 1, y: 0 };

export default function AnimatedSection({
  id,
  title,
  gradientTitle = false,
  children,
  className = "",
}: {
  id: string;
  title: string;
  gradientTitle?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`py-20 md:py-28 scroll-mt-20 ${className}`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={defaultUp}
          whileInView={defaultVisible}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <h2
            className={`text-3xl md:text-4xl font-bold tracking-tight ${
              gradientTitle ? "gradient-text" : "text-white"
            }`}
          >
            {title}
          </h2>
          <div className="title-underline" />
        </motion.div>
        {children}
      </div>
    </motion.section>
  );
}

export function AnimatedStagger({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
        hidden: {},
      }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.4 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
