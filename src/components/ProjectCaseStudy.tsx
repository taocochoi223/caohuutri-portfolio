import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitBranch,
  Layers,
  Network,
} from 'lucide-react';
import { Language, ProjectCaseStudyData } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';
import { HrConnectDiagram } from './diagrams/HrConnectDiagram';
import { VClosetDiagram } from './diagrams/VClosetDiagram';

interface ProjectCaseStudyProps {
  project: ProjectCaseStudyData;
  lang: Language;
  defaultDiagramOpen?: boolean;
}

export function ProjectCaseStudy({
  project,
  lang,
  defaultDiagramOpen = true,
}: ProjectCaseStudyProps) {
  const [activeTabId, setActiveTabId] = useState(project.deepDives[0]?.id ?? '');
  const [diagramOpen, setDiagramOpen] = useState(defaultDiagramOpen);
  const copy = uiCopy[lang].projects;

  const activeTab =
    project.deepDives.find((tab) => tab.id === activeTabId) ?? project.deepDives[0];

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 ease-out hover:border-sky-400/50 hover:shadow-lg hover:shadow-sky-500/5 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
              {project.badge[lang]}
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {project.period}
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {project.name}
          </h3>
          <p className="mt-1 text-base font-medium text-slate-600 dark:text-slate-300">
            {project.subtitle[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-400"
          >
            <GitBranch className="h-3.5 w-3.5" />
            <span>{copy.viewRepo}</span>
            <ExternalLink className="h-3 w-3 opacity-65" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>{copy.viewLive}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {/* Role + Summary + Scale */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {project.summary[lang]}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.scaleBadges.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {copy.roleLabel}
          </div>
          <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
            {project.role[lang]}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>{project.teamContext[lang]}</span>
            <span>•</span>
            <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              {project.contributionStat[lang]}
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {project.repoNote[lang]}
          </div>
        </div>
      </div>

      {/* Architecture Diagram Toggle */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Network className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {project.diagramTitle[lang]}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setDiagramOpen((prev) => !prev)}
            aria-expanded={diagramOpen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
          >
            <span>{diagramOpen ? copy.hideDiagram : copy.showDiagram}</span>
            {diagramOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {diagramOpen && (
          <div className="mt-4">
            {project.id === 'hr-connect' ? <HrConnectDiagram /> : <VClosetDiagram />}
            <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
              {project.diagramCaption[lang]}
            </p>
          </div>
        )}
      </div>

      {/* Interactive Deep-Dive Tabs */}
      <div className="mt-7">
        <div className="mb-3 flex items-center gap-2">
          <Layers className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {copy.deepDiveLabel}
          </h4>
        </div>

        <div
          role="tablist"
          aria-label={`${project.name} engineering deep-dives`}
          className="flex flex-wrap gap-2"
        >
          {project.deepDives.map((tab) => {
            const isSelected = tab.id === activeTab?.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${project.id}-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`${project.id}-panel-${tab.id}`}
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>

        {activeTab && (
          <div
            role="tabpanel"
            id={`${project.id}-panel-${activeTab.id}`}
            aria-labelledby={`${project.id}-tab-${activeTab.id}`}
            className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/80"
          >
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              {activeTab.summary[lang]}
            </p>

            <ul className="mt-4 space-y-2.5">
              {activeTab.highlights[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-3.5 dark:border-slate-800">
              {activeTab.techFocus.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full Stack Pills */}
      <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
        <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {copy.stackLabel}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 transition-colors duration-150 hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
