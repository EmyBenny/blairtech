import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, LayoutGrid, List, Play, Search, X } from 'lucide-react';
import { PROJECTS, Project, SHOWCASE_CATEGORIES, ShowcaseCategory } from '../data/portfolioData';
import { ModalViewMode, ProjectCard, ProjectVisualPreview } from './ProjectCard';

interface ShowcaseSectionProps {
  onSelectProject: (project: Project, mode?: ModalViewMode) => void;
}

type SortOrder = 'newest' | 'oldest' | 'az';

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({ onSelectProject }) => {
  const [category, setCategory] = useState<ShowcaseCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [globalShotIndex, setGlobalShotIndex] = useState<0 | 1>(0);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => Boolean(p.featuredImage)),
    []
  );
  const currentSpotlight = featuredProjects[spotlightIndex] ?? PROJECTS[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const item of PROJECTS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    }).sort((a, b) => {
      if (sortOrder === 'newest') return b.sortDate.localeCompare(a.sortDate);
      if (sortOrder === 'oldest') return a.sortDate.localeCompare(b.sortDate);
      return a.title.localeCompare(b.title);
    });
  }, [category, searchQuery, sortOrder]);

  const cycleSpotlight = (delta: number) => {
    const len = featuredProjects.length;
    if (len === 0) return;
    setSpotlightIndex((prev) => (prev + delta + len) % len);
  };

  const resetFilters = () => {
    setCategory('All');
    setSearchQuery('');
    setSortOrder('newest');
  };

  return (
    <div className="space-y-14">
      {/* 1. Showcase Hero + Interactive Spotlight Card */}
      <section aria-labelledby="showcase-hero-heading" className="space-y-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Summary */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Design &amp; Engineering Showcase · 20 Live Web Applications
              </p>

              <h1
                id="showcase-hero-heading"
                className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50 text-balance"
              >
                Browse deployed products across AI, fintech, logistics, and digital commerce.
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                Every card below displays real Homepage Hero and Front Page Overview captures from
                deployed websites. Switch views across any card, inspect Case Details, or launch an
                interactive live preview in-page.
              </p>
            </div>

            {/* 4-Card Summary Strip */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                <strong className="font-display block text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                  {PROJECTS.length}
                </strong>
                <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                  Live Deployments
                </span>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                <strong className="font-display block text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                  6
                </strong>
                <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                  Industry Verticals
                </span>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                <strong className="font-display block text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  End-to-End
                </strong>
                <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                  UI to Production
                </span>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                <strong className="font-display block text-2xl font-bold tracking-tight text-blue-600 tabular-nums dark:text-blue-400">
                  2026
                </strong>
                <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                  Active Release Cycle
                </span>
              </div>
            </div>
          </div>

          {/* Right Spotlight Carousel Card */}
          <div className="lg:col-span-5">
            <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Spotlight
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {String(spotlightIndex + 1).padStart(2, '0')} /{' '}
                    {String(featuredProjects.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cycleSpotlight(-1)}
                    aria-label="Previous featured project"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleSpotlight(1)}
                    aria-label="Next featured project"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600 cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(currentSpotlight, 'gallery')}
                className="w-full border-b border-zinc-200 text-left dark:border-zinc-800 cursor-pointer"
              >
                <ProjectVisualPreview
                  project={currentSpotlight}
                  shotIndex={globalShotIndex}
                  aspectClass="aspect-[16/10]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                      {currentSpotlight.category}
                    </span>{' '}
                    · <span className="font-mono tabular-nums">{currentSpotlight.deployedDate}</span>
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {currentSpotlight.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {currentSpotlight.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => onSelectProject(currentSpotlight, 'gallery')}
                    className="text-xs font-semibold text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer"
                  >
                    Case Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProject(currentSpotlight, 'preview')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview App</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Marquee Verticals Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-zinc-200 py-3 dark:border-zinc-800"
      >
        <div className="marquee-track gap-8 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            Selected Works · Hospitality Systems · AI &amp; SaaS Platforms · Fintech &amp; Brokerage · GPS Logistics &amp; Tracking · Digital Storefronts · Social &amp; Matchmaking ·
          </span>
          <span>
            Selected Works · Hospitality Systems · AI &amp; SaaS Platforms · Fintech &amp; Brokerage · GPS Logistics &amp; Tracking · Digital Storefronts · Social &amp; Matchmaking ·
          </span>
        </div>
      </div>

      {/* 3. Project Directory Controls + Grid/List */}
      <section aria-labelledby="directory-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Project Directory
            </p>
            <h2
              id="directory-heading"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
            >
              Browse work by category.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
            Toggle between each website’s Hero Section and Front Page Overview right on any card, or
            switch all cards at once below.
          </p>
        </div>

        {/* Category Filter Tabs with Live Counts */}
        <div className="space-y-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-100 p-1.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {SHOWCASE_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count = categoryCounts[cat] ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-950 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:bg-white/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-blue-300 dark:text-blue-600' : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, Capture Mode, Count, Sort & Grid/List Bar */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, domain, or stack..."
                aria-label="Search showcase projects"
                className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-10 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-blue-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
              {/* Global Hero / Front Page Switcher */}
              <div
                role="group"
                aria-label="Switch all cards between Hero Section and Front Page Overview"
                className="inline-flex items-center rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  onClick={() => setGlobalShotIndex(0)}
                  aria-pressed={globalShotIndex === 0}
                  className={`h-9 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    globalShotIndex === 0
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                  }`}
                >
                  Hero Sections
                </button>
                <button
                  type="button"
                  onClick={() => setGlobalShotIndex(1)}
                  aria-pressed={globalShotIndex === 1}
                  className={`h-9 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    globalShotIndex === 1
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                  }`}
                >
                  Front Pages
                </button>
              </div>

              <div className="text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                Showing{' '}
                <span className="font-mono font-semibold text-zinc-950 tabular-nums dark:text-zinc-100">
                  {filteredProjects.length}
                </span>{' '}
                of <span className="font-mono tabular-nums">{PROJECTS.length}</span>
              </div>

              <label className="sr-only" htmlFor="showcase-sort-select">
                Sort projects
              </label>
              <select
                id="showcase-sort-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="h-11 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-900 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="az">Alphabetical (A–Z)</option>
              </select>

              <div
                role="group"
                aria-label="Switch layout view"
                className="flex items-center rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`grid h-9 w-9 place-items-center rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`grid h-9 w-9 place-items-center rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                  }`}
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Directory Results */}
        {filteredProjects.length > 0 ? (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'
                : 'flex flex-col gap-4'
            }
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                viewMode={viewMode}
                defaultShotIndex={globalShotIndex}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-14 text-center dark:border-zinc-800 dark:bg-zinc-900/60">
            <p className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
              No deployments match your current filter.
            </p>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
