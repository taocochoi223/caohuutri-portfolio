import { Language } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface FooterProps {
  fullName: string;
  lang: Language;
}

export function Footer({ fullName, lang }: FooterProps) {
  const copy = uiCopy[lang].footer;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <p>
          © {year} {fullName}. {copy.rights}
        </p>
        <p className="font-mono">{copy.builtWith}</p>
      </div>
    </footer>
  );
}
