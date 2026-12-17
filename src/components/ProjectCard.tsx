import React, { Fragment, useEffect, useState } from 'react';
import { ExternalLink, FileText, Play } from 'lucide-react';
import { PreviewArchetype, Project } from '../data/portfolioData';

export type ModalViewMode = 'gallery' | 'preview';

interface ProjectCardProps {
  project: Project;
  viewMode?: 'grid' | 'list';
  defaultShotIndex?: 0 | 1;
  onSelect: (project: Project, initialMode?: ModalViewMode) => void;
}

export const ProjectVisualPreview: React.FC<{
  project: Project;
  aspectClass?: string;
  shotIndex?: 0 | 1;
}> = ({ project, aspectClass = 'aspect-[16/10]', shotIndex = 0 }) => {
  const [imgError, setImgError] = useState(false);
  const activeShot = project.homepageScreenshots[shotIndex] ?? project.homepageScreenshots[0];

  useEffect(() => {
    setImgError(false);
  }, [activeShot?.src]);

  if (activeShot && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 ${aspectClass}`}>
        <img
          src={activeShot.src}
          alt={`${project.title} — ${activeShot.label}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return <ArchetypeVisual project={project} aspectClass={aspectClass} />;
};

const ArchetypeVisual: React.FC<{
  project: Project;
  aspectClass: string;
}> = ({ project, aspectClass }) => {
  const archetype: PreviewArchetype = project.previewArchetype;
  const domainHost = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-zinc-100 p-4 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 ${aspectClass}`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 pb-2 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <span className="truncate font-mono">{domainHost}</span>
        <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 shrink-0">
          {project.index}
        </span>
      </div>

      {archetype === 'hotel-booking' && (
        <div className="my-auto grid grid-cols-3 gap-2 py-2">
          <div className="col-span-2 space-y-1.5 rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="h-2 w-2/3 rounded-sm bg-zinc-900 dark:bg-zinc-100" />
            <div className="h-1.5 w-full rounded-sm bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
            <span className="font-mono text-[10px] text-zinc-400">Suites</span>
            <span className="font-mono text-xs font-semibold tabular-nums">98% Occ</span>
          </div>
        </div>
      )}

      {archetype !== 'hotel-booking' && (
        <div className="my-auto flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-4 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
          {project.title} · {project.category}
        </div>
      )}

      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
        <span className="truncate font-medium text-zinc-900 dark:text-zinc-100">
          {project.title}
        </span>
        <span className="truncate shrink-0 pl-2">{project.locationOrScope}</span>
      </div>
    </div>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  viewMode = 'grid',
  defaultShotIndex = 0,
  onSelect,
}) => {
  const [shotIndex, setShotIndex] = useState<0 | 1>(defaultShotIndex);

  useEffect(() => {
    setShotIndex(defaultShotIndex);
  }, [defaultShotIndex]);

  const currentShotLabel = shotIndex === 0 ? 'Hero Section' : 'Front Page';

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col justify-between gap-5 rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-200 hover:border-zinc-400 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-600">
        <div className="w-full shrink-0 overflow-hidden rounded-xl border border-zinc-200 sm:w-56 dark:border-zinc-800">
          <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
            <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              {currentShotLabel}
            </span>
            <div className="inline-flex items-center gap-1 rounded border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setShotIndex(0)}
                className={`rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
                  shotIndex === 0
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                Hero
              </button>
              <button
                type="button"
                onClick={() => setShotIndex(1)}
                className={`rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
                  shotIndex === 1
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                Front Page
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelect(project, 'gallery')}
            aria-label={`Inspect ${project.title} ${currentShotLabel}`}
            className="block w-full cursor-pointer"
          >
            <ProjectVisualPreview
              project={project}
              shotIndex={shotIndex}
              aspectClass="aspect-[16/10]"
            />
          </button>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-mono font-semibold text-blue-600 tabular-nums dark:text-blue-400">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.deployedDate}</span>
          </div>

          <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            <button
              type="button"
              onClick={() => onSelect(project, 'gallery')}
              className="text-left transition-colors hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-1 line-clamp-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {project.stack.map((tech, idx) => (
              <Fragment key={tech}>
                {idx > 0 && <span aria-hidden="true">/</span>}
                <span>{tech}</span>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(project, 'gallery')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Case Details</span>
          </button>

          <button
            type="button"
            onClick={() => onSelect(project, 'preview')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview App</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-600">
      {/* Compact Browser Header with Hero / Front Page Switcher */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50 px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-950">
        <span className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
        </span>

        <div
          role="group"
          aria-label={`Switch preview capture for ${project.title}`}
          className="inline-flex items-center gap-0.5 rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900 shrink-0"
        >
          <button
            type="button"
            onClick={() => setShotIndex(0)}
            aria-pressed={shotIndex === 0}
            className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              shotIndex === 0
                ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Hero
          </button>
          <button
            type="button"
            onClick={() => setShotIndex(1)}
            aria-pressed={shotIndex === 1}
            className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              shotIndex === 1
                ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Front Page
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(project, 'gallery')}
        aria-label={`Inspect ${project.title} ${currentShotLabel}`}
        className="w-full border-b border-zinc-200 text-left focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-800 cursor-pointer"
      >
        <ProjectVisualPreview
          project={project}
          shotIndex={shotIndex}
          aspectClass="aspect-[16/10]"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {project.category}
              </span>
            </div>
            <span className="font-mono tabular-nums">{project.deployedDate}</span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            <button
              type="button"
              onClick={() => onSelect(project, 'gallery')}
              className="text-left transition-colors hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {project.subtitle}
          </p>

          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>
        </div>

        <div className="mt-5 space-y-4 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {project.stack.map((tech, idx) => (
              <Fragment key={tech}>
                {idx > 0 && <span aria-hidden="true">/</span>}
                <span>{tech}</span>
              </Fragment>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => onSelect(project, 'gallery')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Case Details</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelect(project, 'preview')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview App</span>
              </button>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live deployment in new tab`}
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-50 shrink-0"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
