import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Language, Theme } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface NavbarProps {
  brandMark: string;
  lang: Language;
  theme: Theme;
  activeSection?: string;
  scrollProgress?: number;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function Navbar({
  brandMark,
  lang,
  theme,
  activeSection = '',
  scrollProgress = 0,
  onToggleLang,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = uiCopy[lang].nav;

  const navLinks = [
    { id: 'projects', href: '#projects', label: copy.projects },
    { id: 'skills', href: '#skills', label: copy.skills },
    { id: 'journey', href: '#journey', label: copy.journey },
    { id: 'contact', href: '#contact', label: copy.contact },
  ];

  const clampedProgress = Math.min(100, Math.max(0, scrollProgress));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-base font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/40 bg-sky-500/10 text-xs font-bold text-sky-600 transition-transform duration-200 group-hover:scale-105 dark:text-sky-400">
            CHT
          </span>
          <span>{brandMark}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-slate-600 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-sky-500 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={copy.switchToLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
          >
            <span className={lang === 'en' ? 'text-sky-600 dark:text-sky-400' : 'opacity-60'}>EN</span>
            <span className="opacity-40">/</span>
            <span className={lang === 'vi' ? 'text-sky-600 dark:text-sky-400' : 'opacity-60'}>VI</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.switchThemeLight : copy.switchThemeDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-200 hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-[width] duration-150 ease-out motion-reduce:transition-none"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
