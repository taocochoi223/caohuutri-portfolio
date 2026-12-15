import { ArrowDownRight, Download, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { Language, ProfileData } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface HeroProps {
  profile: ProfileData;
  lang: Language;
}

export function Hero({ profile, lang }: HeroProps) {
  const copy = uiCopy[lang].hero;

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="bg-tech-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availabilityBadge[lang]}
            </div>

            <div className="flex items-center gap-4 sm:gap-5">
              {profile.avatarUrl && (
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="h-16 w-16 shrink-0 rounded-2xl object-cover object-top shadow-sm ring-2 ring-slate-200 transition-transform duration-200 hover:scale-105 sm:h-20 sm:w-20 dark:ring-slate-700"
                />
              )}
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                  {profile.fullName}
                </h1>

                <p className="mt-2 font-mono text-base font-medium text-sky-600 sm:text-lg dark:text-sky-400">
                  {profile.headlineRole[lang]}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.heroSummary[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-500 hover:shadow-md hover:shadow-sky-500/20 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>{copy.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-600 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-400"
              >
                <Mail className="h-4 w-4" />
                <span>{copy.secondaryCta}</span>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
              >
                <Github className="h-4 w-4" />
                <span>{copy.githubCta}</span>
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-600 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-400"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}

              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <Download className="h-4 w-4" />
                  <span>{copy.downloadCv}</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-slate-100 shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 hover:shadow-sky-500/10 dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" />
                  profile.json
                </span>
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs leading-relaxed sm:text-[13px]">
                <p className="text-slate-400">
                  <span className="text-emerald-400">$</span> {profile.terminalSnapshot.command}
                </p>
                <div className="space-y-2 rounded-xl bg-slate-950/80 p-3.5">
                  <div>
                    <span className="text-sky-400">backend_core</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-slate-200">"{profile.terminalSnapshot.focus}"</span>
                  </div>
                  <div>
                    <span className="text-sky-400">data_and_infra</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-slate-200">"{profile.terminalSnapshot.architecture}"</span>
                  </div>
                  <div>
                    <span className="text-sky-400">integrations</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-slate-200">"{profile.terminalSnapshot.integrations}"</span>
                  </div>
                  <div>
                    <span className="text-sky-400">verified_scale</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-amber-300">"{profile.terminalSnapshot.verifiedScale}"</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sky-400">status</span>
                    <span className="text-slate-500">:&nbsp;</span>
                    <span className="text-emerald-400">"{profile.terminalSnapshot.status}"</span>
                    <span
                      aria-hidden="true"
                      className="ml-1.5 inline-block h-3.5 w-1.5 animate-pulse bg-emerald-400"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {copy.metricsEyebrow}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.metrics.map((metric) => (
              <div
                key={metric.id}
                className="card-interactive group rounded-xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-sm hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="font-mono text-2xl font-bold text-sky-600 transition-transform duration-200 group-hover:translate-x-0.5 dark:text-sky-400">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {metric.label[lang]}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {metric.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
