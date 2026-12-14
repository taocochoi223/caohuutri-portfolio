import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { Language, ProfileData } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface JourneySectionProps {
  profile: ProfileData;
  lang: Language;
}

export function JourneySection({ profile, lang }: JourneySectionProps) {
  const copy = uiCopy[lang].journey;

  return (
    <section id="journey" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          {copy.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {copy.title}
        </h2>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{copy.subtitle}</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="card-interactive group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 transition-transform duration-200 group-hover:scale-110 dark:text-emerald-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {copy.educationTitle}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {profile.education.school[lang]}
                </h3>
              </div>
            </div>

            <div className="mt-4 space-y-1">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {profile.education.degree[lang]}
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>{profile.education.period}</span>
                <span>•</span>
                <span>
                  {copy.studentIdLabel}: {profile.education.studentId}
                </span>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
              {profile.education.highlights[lang].map((item) => (
                <li key={item} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </div>

          {profile.certifications.length > 0 && (
            <div className="card-interactive group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 transition-transform duration-200 group-hover:scale-110 dark:text-sky-400">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {copy.certificationsTitle}
                </h3>
              </div>

              <ul className="mt-5 space-y-4">
                {profile.certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/75 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-sm dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-500/40"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                        {cert.title}
                      </h4>
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${copy.verifyLabel} ${cert.title}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 font-mono text-[11px] font-medium text-sky-700 transition-colors hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-sky-400 dark:hover:border-sky-400/60"
                      >
                        <span>{copy.verifyLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {cert.issuer} • {cert.date}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {cert.focus[lang]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <div className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {copy.milestonesTitle}
          </div>

          <div className="relative space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
            {profile.milestones.map((item) => (
              <div key={item.id} className="group relative">
                <span
                  className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-sky-500 bg-white transition-all duration-200 group-hover:scale-125 group-hover:bg-sky-500 dark:bg-slate-950"
                  aria-hidden="true"
                />
                <div className="card-interactive rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title[lang]}
                    </h4>
                    <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.organization[lang]}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description[lang]}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-950 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
