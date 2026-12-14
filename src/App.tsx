import { useEffect, useState } from 'react';
import { profile } from './data/profile';
import { uiCopy } from './data/uiCopy';
import { Language, Theme } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = window.localStorage.getItem('portfolio_lang');
    return saved === 'vi' ? 'vi' : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = window.localStorage.getItem('portfolio_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {uiCopy[lang].skipToContent}
      </a>

      <Navbar
        brandMark={profile.brandMark}
        lang={lang}
        theme={theme}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'vi' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content">
        <Hero profile={profile} lang={lang} />
        <ProjectsSection projects={profile.projects} lang={lang} />
        <SkillsSection skills={profile.skills} lang={lang} />
        <JourneySection profile={profile} lang={lang} />
        <ContactSection profile={profile} lang={lang} />
      </main>

      <Footer fullName={profile.fullName} lang={lang} />
    </div>
  );
}

export default App;
