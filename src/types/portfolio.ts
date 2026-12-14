export type Language = 'en' | 'vi';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface HeadlineMetric {
  id: string;
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ProjectDeepDiveTab {
  id: string;
  label: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    vi: string[];
  };
  techFocus: string[];
}

export interface ProjectCaseStudyData {
  id: 'hr-connect' | 'v-closet';
  name: string;
  subtitle: LocalizedText;
  badge: LocalizedText;
  period: string;
  role: LocalizedText;
  teamContext: LocalizedText;
  contributionStat: LocalizedText;
  repoUrl: string;
  repoNote: LocalizedText;
  liveUrl?: string;
  summary: LocalizedText;
  scaleBadges: string[];
  techStack: string[];
  diagramTitle: LocalizedText;
  diagramCaption: LocalizedText;
  deepDives: ProjectDeepDiveTab[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  coreItems: string[];
  supportingItems: string[];
}

export interface MilestoneItem {
  id: string;
  period: string;
  title: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  focus: LocalizedText;
  verifyUrl: string;
}

export interface ProfileData {
  brandMark: string;
  fullName: string;
  displayName: LocalizedText;
  headlineRole: LocalizedText;
  availabilityBadge: LocalizedText;
  heroSummary: LocalizedText;
  location: LocalizedText;
  email: string;
  phone?: string;
  phoneDisplay?: string;
  zaloUrl?: string;
  githubUrl: string;
  githubHandle: string;
  // Leave empty until LinkedIn URL is ready; UI renders it automatically once populated.
  linkedinUrl: string;
  // Drop your PDF at public/cv.pdf and set cvUrl: '/cv.pdf' to activate the Download CV button.
  cvUrl: string;
  avatarUrl?: string;
  education: {
    school: LocalizedText;
    degree: LocalizedText;
    studentId: string;
    period: string;
    highlights: {
      en: string[];
      vi: string[];
    };
  };
  terminalSnapshot: {
    command: string;
    focus: string;
    architecture: string;
    integrations: string;
    verifiedScale: string;
    status: string;
  };
  metrics: HeadlineMetric[];
  projects: ProjectCaseStudyData[];
  skills: SkillGroup[];
  milestones: MilestoneItem[];
  certifications: CertificationItem[];
}
