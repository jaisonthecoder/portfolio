"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { profile } from "@/data/portfolio";

const NAV_ITEMS: { id: string; label: string }[] = [
  { id: "hero", label: "Home" },
  { id: "design-to-code", label: "Design → Code" },
  { id: "about", label: "About" },
  { id: "experience", label: "Resume" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "libraries", label: "Libraries" },
  { id: "github", label: "GitHub" },
  { id: "tech", label: "Skills" },
  { id: "contact", label: "Contact" },
];


export default function Sidebar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile: hamburger */}
      <button
        type="button"
        onClick={() => setMobileOpen((o) => !o)}
        className="xl:hidden fixed top-4 left-4 z-[60] p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 backdrop-blur-sm"
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {mobileOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>
      {mobileOpen && (
        <div
          className="xl:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}

      {/* Dock: floating panel with rounded corners and frosted glass (Drake-style) */}
      <aside
        className={`fixed z-50 flex flex-col transition-transform duration-300 ease-out
          xl:left-6 xl:top-6 xl:bottom-6 xl:w-60 xl:rounded-2xl
          xl:bg-slate-900/50 xl:backdrop-blur-2xl xl:border xl:border-white/10 xl:shadow-2xl
          ${mobileOpen ? "translate-x-0" : "-translate-x-full xl:translate-x-0"}
          w-[280px] left-0 top-0 bottom-0 rounded-none
          bg-[#0a0a0f]/98 backdrop-blur-xl border-r border-white/5
        `}
        aria-label="Main navigation"
      >
        {/* Profile block (top of dock) */}
        <div className="p-5 xl:p-6 flex-shrink-0">
          <a href="#hero" className="block group text-center xl:text-left">
            <div className="relative w-16 h-16 xl:w-20 xl:h-20 rounded-full overflow-hidden border-2 border-white/15 group-hover:border-cyan-400/50 transition-colors mx-auto xl:mx-0 flex-shrink-0">
              <Image
                src="/images/jaison.png"
                alt={profile.name}
                fill
                className="object-cover"
                sizes="80px"
                priority
              />
            </div>
            <p className="font-bold text-white mt-3 text-lg group-hover:text-cyan-400 transition-colors">
              {profile.name.split(" ")[0]}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Designer & Full-Stack Developer
            </p>
          </a>
          <div className="mt-4 space-y-1 text-[11px] text-slate-500 xl:text-left text-center">
            <a href={`mailto:${profile.email}`} className="block text-cyan-400/90 hover:text-cyan-400 truncate">
              {profile.email}
            </a>
            <p>{profile.location}</p>
          </div>
          <a
            href="#contact"
            className="mt-4 block w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold text-sm text-center transition-colors"
          >
            Hire Me!
          </a>
        </div>

        {/* Menu (middle) */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 min-h-0">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = mounted && activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`block py-2 px-3 rounded-lg text-sm transition-colors ${
                      isActive
                        ? "text-cyan-400 font-medium"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Social (bottom of dock) */}
        <div className="p-4 flex-shrink-0 border-t border-white/5 flex flex-col items-center xl:items-center gap-3">
          <div className="flex xl:flex-col gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
          <p className="text-[10px] text-slate-600">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </aside>
    </>
  );
}
