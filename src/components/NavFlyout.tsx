"use client";

import { useState, useEffect } from "react";

const NAV_ITEMS: { id: string; label: string; icon: "home" | "palette" | "user" | "briefcase" | "folder" | "layers" | "book" | "github" | "chart" | "mail" }[] = [
  { id: "hero", label: "Home", icon: "home" },
  { id: "design-to-code", label: "Design → Code", icon: "palette" },
  { id: "about", label: "About", icon: "user" },
  { id: "experience", label: "Resume", icon: "briefcase" },
  { id: "work", label: "Work", icon: "folder" },
  { id: "services", label: "Services", icon: "layers" },
  { id: "libraries", label: "Libraries", icon: "book" },
  { id: "github", label: "GitHub", icon: "github" },
  { id: "tech", label: "Skills", icon: "chart" },
  { id: "contact", label: "Contact", icon: "mail" },
];

function Icon({ name }: { name: string }) {
  const c = "currentColor";
  const w = 20;
  const h = 20;
  switch (name) {
    case "home":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
    case "palette":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4m0-0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>;
    case "user":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
    case "briefcase":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6v.01M12 8v.01M20 12v.01M12 12v.01M20 8v.01M12 8v.01M16 12v.01" /></svg>;
    case "folder":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>;
    case "layers":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>;
    case "book":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
    case "github":
      return <svg className="w-5 h-5 flex-shrink-0" fill={c} viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>;
    case "chart":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
    case "mail":
      return <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke={c} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
    default:
      return <span className="w-2 h-2 rounded-full bg-current" />;
  }
}

export default function NavFlyout() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed right-0 top-1/2 z-50 -translate-y-1/2 hidden xl:flex flex-col gap-1 py-4 px-2 rounded-l-2xl bg-slate-900/50 backdrop-blur-2xl border-l border-white/10 shadow-2xl"
      aria-label="Page sections"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = mounted && activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            title={item.label}
            className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${
              isActive ? "text-cyan-400 bg-cyan-500/15" : "text-slate-500 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon name={item.icon} />
          </a>
        );
      })}
    </nav>
  );
}
