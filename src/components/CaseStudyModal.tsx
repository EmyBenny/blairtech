import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Image as ImageIcon, Play, X } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { ModalViewMode } from './ProjectCard';

interface CaseStudyModalProps {
  project: Project | null;
  initialMode?: ModalViewMode;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  initialMode = 'gallery',
  onClose,
  onRequestSimilar,
}) => {
  const [mode, setMode] = useState<ModalViewMode>(initialMode);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setMode(initialMode);
    setActiveSlide(0);
  }, [project, initialMode]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const screenshots = project.homepageScreenshots;
  const currentShot = screenshots[activeSlide] ?? screenshots[0];

  const cycleSlide = (delta: number) => {
    setActiveSlide((prev) => (prev + delta + screenshots.length) % screenshots.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="page-transition relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-mono font-semibold text-blue-600 tabular-nums dark:text-blue-400">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.deployedDate}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project showcase modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Showcase (Homepage Hero & Front Page Gallery) or In-Page Live Iframe Preview */}
        {mode === 'gallery' ? (
          <div className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
              <img
                src={currentShot.src}
                alt={`${project.title} — ${currentShot.label}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => cycleSlide(-1)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-zinc-200 bg-white/90 text-zinc-900 shadow-md backdrop-blur-xs transition-colors hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleSlide(1)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-zinc-200 bg-white/90 text-zinc-900 shadow-md backdrop-blur-xs transition-colors hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip: Homepage Hero + Page Overview */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                {screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`group flex items-center gap-2.5 rounded-xl border p-1.5 pr-3 text-left transition-all cursor-pointer ${
                      idx === activeSlide
                        ? 'border-blue-600 bg-white shadow-xs dark:border-blue-400 dark:bg-zinc-950'
                        : 'border-zinc-200 bg-white/70 opacity-80 hover:opacity-100 dark:border-zinc-800 dark:bg-zinc-950/60'
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.label}
                      referrerPolicy="no-referrer"
                      className="h-10 w-16 rounded-lg object-cover object-top"
                    />
                    <div>
                      <span className="font-mono block text-[10px] font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                        0{idx + 1}
                      </span>
                      <span className="block text-xs font-medium text-zinc-900 whitespace-nowrap dark:text-zinc-100">
                        {shot.label}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                {currentShot.label} · {activeSlide + 1} / {screenshots.length}
              </span>
            </div>
          </div>
        ) : (
          <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-5 py-2.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <span className="truncate font-mono">{project.liveUrl}</span>
              <span className="whitespace-nowrap font-medium text-blue-600 dark:text-blue-400">
                Embedded Live Preview
              </span>
            </div>
            <div className="relative h-[460px] w-full bg-white dark:bg-zinc-950">
              <iframe
                src={project.liveUrl}
                title={`${project.title} live preview`}
                className="h-full w-full border-0"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </div>
        )}

        {/* Case Details Content */}
        <div className="p-6 sm:p-8">
          <h2
            id="modal-project-title"
            className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50 text-balance"
          >
            {project.title}
          </h2>
          <p className="mt-1 text-base font-medium text-blue-600 dark:text-blue-400">
            {project.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Key Implemented Features
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-800 dark:text-zinc-200"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                  Architecture:
                </span>{' '}
                <span className="font-mono">{project.stack.join(' · ')}</span>
              </div>
              <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                Scope: {project.locationOrScope}
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {mode === 'gallery' ? (
                <button
                  type="button"
                  onClick={() => setMode('preview')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Launch In-Page Live Preview</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setMode('gallery')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Homepage Pictures</span>
                </button>
              )}

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 whitespace-nowrap shrink-0"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSimilar(project.title);
              }}
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-blue-600/30 bg-blue-600/10 px-4 py-2 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-600/15 dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inquire About Similar Build
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
