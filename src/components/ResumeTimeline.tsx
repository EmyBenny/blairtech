import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Download, Check } from 'lucide-react';
import { TIMELINE_ITEMS, SKILL_GROUPS, TimelineEntry } from '../data/portfolioData';

type TrackFilter = 'All' | TimelineEntry['track'];

const TRACK_FILTERS: TrackFilter[] = ['All', 'Engineering', 'Social & Content', 'Education'];

export const ResumeTimeline: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('All');
  const [expandedIds, setExpandedIds] = useState<string[]>(['role-kova', 'role-creator']);
  const [downloaded, setDownloaded] = useState(false);

  const filteredItems =
    activeTrack === 'All'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.track === activeTrack);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded =
    filteredItems.length > 0 && filteredItems.every((item) => expandedIds.includes(item.id));

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredItems.map((item) => item.id));
    }
  };

  const handleDownloadResume = () => {
    const lines = [
      'BLAIR TECH — WEB & MOBILE ENGINEER · SOCIAL MEDIA STRATEGIST',
      'dblair936@gmail.com · WhatsApp & Call: 08131546146',
      '',
      'EXPERIENCE & EDUCATION',
      '====================================================================',
      ...TIMELINE_ITEMS.flatMap((item) => [
        `${item.period} | ${item.title} — ${item.organization} (${item.location})`,
        `Impact: ${item.impactMetric}`,
        item.summary,
        ...item.highlights.map((h) => `  • ${h}`),
        `Tools: ${item.tools.join(', ')}`,
        '',
      ]),
      'CORE CAPABILITIES',
      '====================================================================',
      ...SKILL_GROUPS.map((g) => `${g.category}: ${g.items.join(' · ')}`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Blair_Tech_Resume_2026.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <section aria-labelledby="resume-heading" className="space-y-12">
      {/* Header & Controls */}
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-zinc-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Curriculum Vitae · 2017 — 2026
          </p>
          <h2
            id="resume-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance"
          >
            Engineering Rigor Meets Creator Distribution
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Five years building production React and mobile software alongside a 184K+ cross-platform
            audience and commercial social campaigns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleExpandAll}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>

          <button
            type="button"
            onClick={handleDownloadResume}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5 text-blue-400 dark:text-blue-600" />
                <span>Resume Downloaded</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Track Filter Segmented Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter career timeline by track"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {TRACK_FILTERS.map((track) => {
            const active = activeTrack === track;
            return (
              <button
                key={track}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTrack(track)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'milestone' : 'milestones'}
        </p>
      </div>

      {/* Interactive Timeline */}
      <div className="relative space-y-4">
        {filteredItems.map((entry) => {
          const isOpen = expandedIds.includes(entry.id);
          return (
            <div
              key={entry.id}
              className="rounded-2xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
            >
              <button
                type="button"
                onClick={() => toggleExpand(entry.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-center sm:justify-between cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono font-medium text-zinc-950 tabular-nums dark:text-zinc-100">
                      {entry.period}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-blue-600 dark:text-blue-400">{entry.track}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.location}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {entry.title}{' '}
                    <span className="font-normal text-zinc-500 dark:text-zinc-400">
                      at {entry.organization}
                    </span>
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end shrink-0">
                  <span className="font-mono text-xs font-medium text-zinc-700 tabular-nums dark:text-zinc-300">
                    {entry.impactMetric}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-zinc-100 px-6 pb-6 pt-5 dark:border-zinc-800/80">
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-3xl">
                    {entry.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {entry.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="mt-1 font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    Stack & Focus: {entry.tools.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Capabilities Matrix */}
      <div className="border-t border-zinc-200 pt-10 dark:border-zinc-800">
        <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          Technical & Creative Capabilities
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {group.category}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between border-b border-zinc-100 pb-2 text-sm text-zinc-600 last:border-none last:pb-0 dark:border-zinc-800/80 dark:text-zinc-400"
                  >
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
