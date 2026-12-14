import { Cloud, Database, Plug, Server, ShieldCheck } from 'lucide-react';
import { Language, SkillGroup } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface SkillsSectionProps {
  skills: SkillGroup[];
  lang: Language;
}

const iconMap: Record<string, typeof Server> = {
  backend: Server,
  database: Database,
  integrations: Plug,
  'devops-cloud': Cloud,
  testing: ShieldCheck,
};

export function SkillsSection({ skills, lang }: SkillsSectionProps) {
  const copy = uiCopy[lang].skills;

  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-slate-900/35"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {copy.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{copy.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = iconMap[group.id] ?? Server;
            return (
              <div
                key={group.id}
                className="card-interactive group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 transition-transform duration-200 group-hover:scale-110 group-hover:bg-sky-500/15 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {group.title[lang]}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.description[lang]}
                </p>

                <div className="mt-5">
                  <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {copy.coreLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.coreItems.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-sky-700 transition-colors duration-150 group-hover:border-sky-500/45 dark:text-sky-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {copy.alsoUsedLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.supportingItems.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700 transition-colors duration-150 hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
