import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Language, Theme } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface NavbarProps {
  brandMark: string;
  lang: Language;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function Navbar({
  brandMark,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = uiCopy[lang].nav;

  const navLinks = [
    { href: '#projects', label: copy.projects },
    { href: '#skills', label: copy.skills },
    { href: '#journey', label: copy.journey },
    { href: '#contact', label: copy.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-mono text-base font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/40 bg-sky-500/10 text-xs font-bold text-sky-600 dark:text-sky-400">
            CHT
          </span>
          <span>{brandMark}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={copy.switchToLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
          >
            <span className={lang === 'en' ? 'text-sky-600 dark:text-sky-400' : 'opacity-60'}>EN</span>
            <span className="opacity-40">/</span>
            <span className={lang === 'vi' ? 'text-sky-600 dark:text-sky-400' : 'opacity-60'}>VI</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.switchThemeLight : copy.switchThemeDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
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

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
