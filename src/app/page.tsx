import {
  profile,
  about,
  aboutGreeting,
  experience,
  projects,
  services,
  technologies,
  workSectionTitle,
  workSectionIntro,
  contactHeadline,
  contactSubline,
  ctaButtonText,
  footerTagline,
} from "@/data/portfolio";
import GitHubContributions from "@/components/GitHubContributions";
import LibrariesSection from "@/components/LibrariesSection";
import HeroSection from "@/components/HeroSection";
import DesignToCodeSection from "@/components/DesignToCodeSection";
import AnimatedSection, {
  AnimatedStagger,
  AnimatedItem,
} from "@/components/AnimatedSection";
import { ProjectCards } from "@/components/ProjectCards";

export default function Home() {
  const featuredProjects = projects.filter(
    (p) => (p as { featured?: boolean }).featured
  );
  const otherProjects = projects.filter(
    (p) => !(p as { featured?: boolean }).featured
  );

  return (
    <main className="pt-0">
      <HeroSection />

      <DesignToCodeSection />

      <AnimatedSection id="about" title="About" gradientTitle>
        <h3 className="text-xl font-semibold text-white mb-4">
          {aboutGreeting}
        </h3>
        <p className="text-slate-400 whitespace-pre-line leading-relaxed max-w-2xl">
          {about}
        </p>
      </AnimatedSection>

      <AnimatedSection id="experience" title="Experience" gradientTitle>
        <div className="space-y-0">
          {experience.map((job, i) => (
            <div
              key={i}
              className="group relative pl-8 pb-12 border-l-2 border-white/10 last:pb-0 last:border-l-transparent"
            >
              <span className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 border-2 border-[#0a0a0f]" />
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-semibold text-white">{job.role}</span>
                <span className="text-cyan-400/90">@ {job.company}</span>
                <span className="text-sm text-slate-500">{job.period}</span>
              </div>
              {job.location && (
                <p className="text-xs text-slate-500 mt-0.5">{job.location}</p>
              )}
              <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="work" title={workSectionTitle} gradientTitle>
        <p className="text-slate-500 mb-10 max-w-xl">
          {workSectionIntro}
        </p>
        {featuredProjects.length > 0 && (
          <div className="mb-12">
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-6">
              Featured
            </p>
            <AnimatedStagger className="grid gap-6 sm:grid-cols-2">
              {featuredProjects.map((project, i) => (
                <AnimatedItem key={i}>
                  <ProjectCards project={project} featured />
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </div>
        )}
        {otherProjects.length > 0 && (
          <div>
            {featuredProjects.length > 0 && (
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-6">
                More projects
              </p>
            )}
            <AnimatedStagger className="grid gap-6 sm:grid-cols-2">
              {otherProjects.map((project, i) => (
                <AnimatedItem key={i}>
                  <ProjectCards project={project} />
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </div>
        )}
      </AnimatedSection>

      <AnimatedSection id="services" title="What I do" gradientTitle>
        <AnimatedStagger className="grid gap-6 sm:grid-cols-3">
          {services.map((s, i) => (
            <AnimatedItem key={i}>
              <div className="group h-full p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/[0.08] hover:border-cyan-500/20 transition-all duration-300">
                <h3 className="font-semibold text-white text-lg mb-3">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {s.intro}
                </p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                  {s.thingsLabel}
                </p>
                <p className="text-sm text-slate-300 mb-4">{s.things}</p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                  {s.toolsLabel}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {s.tools.map((t) => (
                    <li
                      key={t}
                      className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-400"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedStagger>
      </AnimatedSection>

      <AnimatedSection id="libraries" title="Libraries & tools" gradientTitle>
        <LibrariesSection />
      </AnimatedSection>

      <AnimatedSection id="github" title="GitHub" gradientTitle>
        <GitHubContributions />
      </AnimatedSection>

      <AnimatedSection id="tech" title="Technologies" gradientTitle>
        <p className="text-slate-500 mb-8">Core stack and practices:</p>
        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
            >
              {tech}
            </span>
          ))}
        </div>
      </AnimatedSection>

      <section
        id="contact"
        className="relative py-24 md:py-32 scroll-mt-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            {contactHeadline}
          </h2>
          <p className="text-slate-500 mb-10 max-w-md mx-auto">
            {contactSubline}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 font-semibold shadow-glow-cyan hover:shadow-[0_0_50px_-10px_rgba(34,211,238,0.7)] transition-shadow"
            >
              {ctaButtonText}
            </a>
            {profile.phone && (
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:border-cyan-500/30 transition-all"
              >
                {profile.phone}
              </a>
            )}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            {profile.location} · <a href={`mailto:${profile.email}`} className="text-cyan-400/90 hover:underline">{profile.email}</a>
          </p>
        </div>
      </section>

      <footer className="py-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-slate-500 text-sm mb-2">{footerTagline}</p>
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind.
          </p>
        </div>
      </footer>
    </main>
  );
}
