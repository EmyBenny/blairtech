import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { Navbar, PageView } from './components/Navbar';
import { ModalViewMode, ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ResumeTimeline } from './components/ResumeTimeline';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import {
  BLOG_POSTS,
  HERO_PORTRAIT,
  OVERVIEW_KPIS,
  PLATFORM_STATS,
  PROJECTS,
  Project,
} from './data/portfolioData';

const VIEW_LABELS: Record<PageView, string> = {
  overview: 'Portfolio Overview',
  showcase: 'Design & Engineering Showcase',
  analytics: 'Social Media Analytics',
  resume: 'Experience & Resume Timeline',
  journal: 'Editorial Journal',
  contact: 'Project Inquiry',
};

export function App() {
  const [activeView, setActiveView] = useState<PageView>('overview');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalMode, setModalMode] = useState<ModalViewMode>('gallery');
  const [inquiryTopic, setInquiryTopic] = useState<string>('');
  const [heroImageError, setHeroImageError] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sienna-theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navigateTo = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: Project, mode: ModalViewMode = 'gallery') => {
    setModalMode(mode);
    setSelectedProject(project);
  };

  const handleRequestSimilar = (projectTitle: string) => {
    setInquiryTopic(projectTitle);
    navigateTo('contact');
  };

  const featuredShowcase = PROJECTS.filter((p) => Boolean(p.featuredImage)).slice(0, 4);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-50">
      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        {/* Page Utility Row: Clean Section Context + Persistent Light/Dark Mode Toggle */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Blair Tech</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-zinc-950 dark:text-zinc-100">
              {VIEW_LABELS[activeView]}
            </span>
          </div>

          <div
            role="group"
            aria-label="Theme preference"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'light'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* View Container with smooth compositor page transition */}
        <div key={activeView} className="page-transition">
          {activeView === 'overview' && (
            <div className="space-y-20">
              {/* 1. Split-Screen Editorial Hero */}
              <section aria-labelledby="hero-heading" className="space-y-10">
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Left Typographic Column */}
                  <div className="flex flex-col justify-between space-y-8 lg:col-span-6">
                    <div className="space-y-5">
                      <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        Web &amp; App Engineer · Social Media Creator &amp; Strategist
                      </p>

                      <h1
                        id="hero-heading"
                        className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.35rem] dark:text-zinc-50 text-balance"
                      >
                        Engineering fast digital products and high-retention social stories.
                      </h1>

                      <p className="max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                        Blair Tech is a web and mobile development studio and creator brand—building
                        resilient React &amp; Next.js applications while directing organic social
                        campaigns for an audience of 184,000+ builders.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => navigateTo('showcase')}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Explore Showcase ({PROJECTS.length})</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => navigateTo('resume')}
                          className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>View Resume Timeline</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        dblair936@gmail.com · WhatsApp: 08131546146 · Available for Q1/Q2 builds
                      </p>
                    </div>
                  </div>

                  {/* Right Portrait Frame */}
                  <div className="lg:col-span-6">
                    <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                      {!heroImageError ? (
                        <img
                          src={HERO_PORTRAIT}
                          alt="Blair Tech founder working at a minimalist concrete and oak studio desk with laptop and camera"
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImageError(true)}
                          className="h-full w-full object-cover lg:max-h-[480px]"
                        />
                      ) : (
                        <div className="flex h-full min-h-[320px] items-center justify-center p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                          Blair Tech · Studio Portrait
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Full-Width 4-Column KPI Strip Below Hero Split */}
                <div className="grid grid-cols-1 gap-4 border-y border-zinc-200 py-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800">
                  {OVERVIEW_KPIS.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</p>
                      <p className="font-display text-3xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                        {item.value}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Subtle Editorial Marquee Divider */}
              <div
                aria-hidden="true"
                className="overflow-hidden border-y border-zinc-200 py-3 dark:border-zinc-800"
              >
                <div className="marquee-track gap-8 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span>
                    selected showcase · hospitality · ai &amp; saas · fintech · logistics · e-commerce · social platforms ·
                  </span>
                  <span>
                    selected showcase · hospitality · ai &amp; saas · fintech · logistics · e-commerce · social platforms ·
                  </span>
                </div>
              </div>

              {/* 2. Featured Showcase Preview */}
              <section aria-labelledby="featured-showcase-heading" className="space-y-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      01. Featured Showcase
                    </p>
                    <h2
                      id="featured-showcase-heading"
                      className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
                    >
                      Recent Deployed Products
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo('showcase')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Browse All {PROJECTS.length} Deployments</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {featuredShowcase.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      viewMode="grid"
                      onSelect={handleSelectProject}
                    />
                  ))}
                </div>
              </section>

              {/* 3. Social Media Analytics Snapshot */}
              <section
                aria-labelledby="analytics-preview-heading"
                className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      02. Creator &amp; Social Media Telemetry
                    </p>
                    <h2
                      id="analytics-preview-heading"
                      className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
                    >
                      Cross-Platform Audience Snapshot
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo('analytics')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Open Full Analytics Dashboard</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {PLATFORM_STATS.map((stat) => (
                    <div
                      key={stat.platform}
                      className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {stat.platform}
                        </span>
                        <span className="font-mono text-blue-600 tabular-nums dark:text-blue-400">
                          {stat.growthPct}
                        </span>
                      </div>
                      <p className="mt-3 font-display text-2xl font-bold text-zinc-950 tabular-nums dark:text-zinc-50">
                        {stat.followers}
                      </p>
                      <p className="mt-1 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                        {stat.engagementRate} eng · {stat.avgReach}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Journal Highlights */}
              <section aria-labelledby="journal-preview-heading" className="space-y-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      03. Editorial Journal
                    </p>
                    <h2
                      id="journal-preview-heading"
                      className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
                    >
                      Latest Technical &amp; Creator Essays
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo('journal')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read All {BLOG_POSTS.length} Articles</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {BLOG_POSTS.slice(0, 2).map((post) => (
                    <article
                      key={post.id}
                      onClick={() => navigateTo('journal')}
                      className="group cursor-pointer rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600"
                    >
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{post.readTime}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-semibold text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {post.excerpt}
                      </p>
                    </article>
                  ))}
                </div>
              </section>

              {/* 5. Direct Contact Section */}
              <div className="border-t border-zinc-200 pt-16 dark:border-zinc-800">
                <ContactSection prefilledTopic={inquiryTopic} />
              </div>
            </div>
          )}

          {activeView === 'showcase' && (
            <ShowcaseSection onSelectProject={handleSelectProject} />
          )}

          {activeView === 'analytics' && <AnalyticsDashboard />}

          {activeView === 'resume' && <ResumeTimeline />}

          {activeView === 'journal' && <BlogSection />}

          {activeView === 'contact' && <ContactSection prefilledTopic={inquiryTopic} />}
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Blair Tech
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              © {new Date().getFullYear()} Blair Tech · dblair936@gmail.com · 08131546146
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {(['overview', 'showcase', 'analytics', 'resume', 'journal', 'contact'] as PageView[]).map(
              (view) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => navigateTo(view)}
                  className="capitalize transition-colors hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
                >
                  {view}
                </button>
              )
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={selectedProject}
        initialMode={modalMode}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}

export default App;
