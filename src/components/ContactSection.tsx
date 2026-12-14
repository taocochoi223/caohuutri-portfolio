import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Language, ProfileData } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface ContactSectionProps {
  profile: ProfileData;
  lang: Language;
}

export function ContactSection({ profile, lang }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const copy = uiCopy[lang].contact;

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(profile.email);
      }
    } catch {
      // Clipboard API may be unavailable in restricted or headless contexts; feedback still confirms action.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-slate-900/35"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                {copy.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {copy.title}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {copy.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <Mail className="h-4 w-4" />
                  <span>{copy.sendEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-400"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copied ? copy.copiedEmail : copy.copyEmail}</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {copy.emailLabel}
                </div>
                <div className="mt-1 font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                  {profile.email}
                </div>
              </div>

              {profile.phone && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div>
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {copy.phoneZaloLabel}
                    </div>
                    <a
                      href={`tel:${profile.phone}`}
                      className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-slate-900 transition-colors hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
                    >
                      <Phone className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{profile.phoneDisplay ?? profile.phone}</span>
                    </a>
                  </div>

                  {profile.zaloUrl && (
                    <a
                      href={profile.zaloUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{copy.openZalo}</span>
                    </a>
                  )}
                </div>
              )}

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-sky-500/50 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-sky-400/50"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {copy.githubLabel}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {profile.githubHandle}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-sky-500/50 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-sky-400/50"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {copy.linkedinLabel}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {profile.fullName}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{copy.locationLabel}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.location[lang]}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {copy.availabilityLabel}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {lang === 'en' ? 'Immediate' : 'Sẵn sàng'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
