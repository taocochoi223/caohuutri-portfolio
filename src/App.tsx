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
import { BackToTop } from './components/BackToTop';

const SECTION_IDS = ['projects', 'skills', 'journey', 'contact'] as const;

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = window.localStorage.getItem('portfolio_lang');
    return saved === 'en' ? 'en' : 'vi';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = window.localStorage.getItem('portfolio_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 400);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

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
        activeSection={activeSection}
        scrollProgress={scrollProgress}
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
      <BackToTop lang={lang} visible={showBackToTop} />
    </div>
  );
}

export default App;
