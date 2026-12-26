import React from 'react';
import { Project } from '../types';
import { ArrowLeft, Github, ExternalLink, Play, BookOpen, CheckCircle2, Film } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface ProjectDetailViewProps {
  project: Project;
  onBack: () => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ project, onBack }) => {
  const heroImage = project.bannerImage || project.coverImage;
  const isDiagramHero = heroImage.endsWith('.svg');
  const pillarsReveal = useReveal(0.06);
  const deepDiveReveal = useReveal(0.06);

  return (
    <div className="w-full bg-white min-h-screen pb-24 animate-in fade-in duration-200">

      {/* Top Back Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
          {project.categoryLabel}
        </span>
      </div>

      {/* Hero Section: Full-bleed dark editorial banner for real screenshots; crisp light technical header + uncropped schematic for SVG diagrams */}
      {isDiagramHero ? (
        <div className="w-full bg-[#FAF9F6] border-y border-neutral-200/80">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 sm:py-14">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-widest text-neutral-500">
              <span>{project.year}</span>
              <span>·</span>
              <span>{project.status}</span>
              {project.role && (
                <>
                  <span>·</span>
                  <span>{project.role}</span>
                </>
              )}
            </div>

            <h1 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900">
              <span className="anim-line-mask">
                <span className="anim-line-inner">{project.title}</span>
              </span>
            </h1>
            <p className="anim-fade-up anim-delay-1 mt-2.5 text-sm sm:text-base text-neutral-600 max-w-3xl">
              {project.subtitle}
            </p>

            {/* Metric Strip */}
            <div className="anim-fade-up anim-delay-2 mt-6 flex flex-wrap gap-2.5">
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-1.5 rounded-md bg-white border border-neutral-200/90 text-xs font-mono text-neutral-800 shadow-2xs transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="text-neutral-500">{m.label}:</span>{' '}
                  <span className="font-semibold text-[#1D2B44]">{m.value}</span>
                </div>
              ))}
            </div>

            {/* Uncropped Technical Overview Schematic */}
            <div className="mt-8 rounded-2xl border border-neutral-200/90 bg-white p-2 sm:p-4 shadow-sm overflow-hidden">
              <img
                src={heroImage}
                alt={`${project.title} Overview Schematic`}
                className="w-full h-auto max-h-[560px] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full bg-[#0A0F1D] relative min-h-[340px] sm:min-h-[460px] flex items-end overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt={project.title}
              className="w-full h-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/55 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pb-8 sm:pb-12 pt-32 sm:pt-44 text-white w-full text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="anim-line-mask">
                <span className="anim-line-inner">{project.title}</span>
              </span>
            </h1>
            <p className="anim-fade-up anim-delay-2 mt-2.5 text-xs sm:text-sm lg:text-base text-neutral-200 font-mono tracking-wide max-w-4xl">
              {project.metrics.map((m) => `${m.label}: ${m.value}`).join('  |  ')}
            </p>
          </div>
        </div>
      )}

      {/* Embedded Showcase Video (when present, e.g. Otterus2D) */}
      {project.showcaseVideo && (
        <div className="max-w-5xl mx-auto px-6 sm:px-10 pt-14">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <Film className="w-5 h-5 text-[#1D2B44]" />
              <h2 className="text-2xl font-bold text-neutral-900">
                Technical Showcase.
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
              Recorded Live in Engine
            </span>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-2.5 sm:p-4 shadow-sm">
            <div className="w-full aspect-video rounded-xl overflow-hidden bg-neutral-950 border border-neutral-200/80">
              <video
                src={project.showcaseVideo}
                poster={project.showcaseVideoPoster}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              >
                Your browser does not support embedded MP4 playback.
              </video>
            </div>
            {project.showcaseVideoCaption && (
              <p className="mt-3 text-xs sm:text-sm text-neutral-600 text-center px-2">
                {project.showcaseVideoCaption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* 3 Pillars Section */}
      <div
        ref={pillarsReveal.ref}
        className={`reveal ${pillarsReveal.visible ? 'is-visible' : ''} max-w-7xl mx-auto px-6 sm:px-10 pt-14 pb-12 border-b border-neutral-100`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {project.pillars.map((pillar, idx) => {
            const isSvgPillar = pillar.image.endsWith('.svg');
            return (
              <div
                key={idx}
                className="flex flex-col transition-all duration-500"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div
                  className={`w-full aspect-[4/3] overflow-hidden border border-neutral-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center rounded-lg ${
                    isSvgPillar ? 'bg-[#FAF9F6] p-1.5' : 'bg-neutral-900'
                  }`}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className={`w-full h-full ${
                      isSvgPillar ? 'object-contain' : 'object-cover hover:scale-105'
                    } transition-transform duration-500`}
                  />
                </div>

                <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                  {pillar.title}
                </h2>

                <p className="mt-3 text-sm text-neutral-700 leading-relaxed font-normal">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Architecture Deep Dive & Key Decisions */}
      <div
        ref={deepDiveReveal.ref}
        className={`reveal ${deepDiveReveal.visible ? 'is-visible' : ''} max-w-5xl mx-auto px-6 sm:px-10 pt-12 space-y-12`}
      >

        {/* Overview Box */}
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-3">
            System Overview.
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
            {project.deepDive.overview}
          </p>
        </div>

        {/* Architecture Blueprint Diagram */}
        {project.architectureDiagram && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-neutral-900">
                Architecture Blueprint.
              </h2>
              <a
                href={project.architectureDiagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
                title="Open full-resolution vector diagram"
              >
                <span>Open Full SVG</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-3 sm:p-5 shadow-sm overflow-hidden">
              <div className="w-full bg-white rounded-xl border border-neutral-200/80 p-2 sm:p-3 flex items-center justify-center">
                <img
                  src={project.architectureDiagram}
                  alt={`${project.title} Architecture Blueprint`}
                  className="w-full h-auto max-h-[540px] object-contain rounded-lg"
                  loading="eager"
                />
              </div>
              {project.architectureCaption && (
                <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-mono text-center">
                  {project.architectureCaption}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Key Engineering Decisions */}
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Architecture &amp; Technical Decisions.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.deepDive.keyArchitecture.map((item, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-neutral-200 bg-[#FAF9F6]/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <h4 className="text-base font-bold text-neutral-900 mb-1.5">
                  {item.title}
                </h4>
                <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Implementation Details */}
        {project.deepDive.technicalTakeaways.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Implementation Notes.
            </h2>
            <div className="space-y-3">
              {project.deepDive.technicalTakeaways.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-neutral-700">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{point}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Links */}
        <div className="pt-8 border-t border-neutral-200 flex flex-wrap items-center gap-4">
          {project.externalLinks.github && (
            <a
              href={project.externalLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D2B44] hover:bg-[#152033] text-white text-xs font-bold tracking-widest uppercase transition-colors shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>
          )}

          {project.externalLinks.docs && (
            <a
              href={project.externalLinks.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#1D2B44] text-[#1D2B44] hover:bg-[#1D2B44] hover:text-white text-xs font-bold tracking-widest uppercase transition-colors shadow-sm"
            >
              <BookOpen className="w-4 h-4" />
              <span>{project.id === 'scary-teacher-titles' ? 'Reels App on Play' : 'Documentation'}</span>
            </a>
          )}

          {project.externalLinks.steam && (
            <a
              href={project.externalLinks.steam}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D2B44] hover:bg-[#152033] text-white text-xs font-bold tracking-widest uppercase transition-colors shadow-sm"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View on Steam</span>
            </a>
          )}

          {project.externalLinks.playStore && (
            <a
              href={project.externalLinks.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D2B44] hover:bg-[#152033] text-white text-xs font-bold tracking-widest uppercase transition-colors shadow-sm"
            >
              <Play className="w-4 h-4" />
              <span>Google Play Store</span>
            </a>
          )}

          <button
            onClick={onBack}
            className="ml-auto px-6 py-3 rounded-lg border border-neutral-300 text-neutral-700 hover:text-black hover:border-black text-xs font-bold tracking-widest uppercase transition-colors"
          >
            Back to Projects
          </button>
        </div>

      </div>

    </div>
  );
};
