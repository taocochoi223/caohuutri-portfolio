import { Language, ProjectCaseStudyData } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';
import { ProjectCaseStudy } from './ProjectCaseStudy';

interface ProjectsSectionProps {
  projects: ProjectCaseStudyData[];
  lang: Language;
}

export function ProjectsSection({ projects, lang }: ProjectsSectionProps) {
  const copy = uiCopy[lang].projects;

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          {copy.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {copy.title}
        </h2>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{copy.subtitle}</p>
      </div>

      <div className="mt-10 space-y-10">
        {projects.map((project, index) => (
          <ProjectCaseStudy
            key={project.id}
            project={project}
            lang={lang}
            defaultDiagramOpen={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
