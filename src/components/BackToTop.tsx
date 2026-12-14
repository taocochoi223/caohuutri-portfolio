import { ArrowUp } from 'lucide-react';
import { Language } from '../types/portfolio';
import { uiCopy } from '../data/uiCopy';

interface BackToTopProps {
  lang: Language;
  visible: boolean;
}

export function BackToTop({ lang, visible }: BackToTopProps) {
  const label = uiCopy[lang].footer.backToTop;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      title={label}
      className={`fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-slate-700 shadow-lg backdrop-blur-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-400 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
