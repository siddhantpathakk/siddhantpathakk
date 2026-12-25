export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  highlights: string[];
  current?: boolean;
  links?: { label: string; href: string }[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  detail?: string;
}

export const experience: ExperienceItem[] = [
  {
    period: 'Aug 2024 – Present',
    role: 'Senior Data Scientist (Data Scientist until Jun 2026)',
    company: 'Singapore Airlines',
    companyUrl: 'https://www.singaporeair.com',
    current: true,
    highlights: [
      'Lead engineer on an AI agent platform that turns plain-English requests into tested workflows.',
      'Architected the current company-wide LLM gateway, with per-team cost tracking and personal-data masking.',
      'Built and run a cited AI answer assistant for B2B travel agents.',
      'Re-architected the AI flight search, cutting running cost and response time.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    period: 'Aug 2020 – May 2024',
    degree: 'B.Eng. Computer Science (Data Science and AI), Honours with Distinction',
    institution: 'Nanyang Technological University',
    detail: 'CGPA 4.27/5.00. Coursework: Machine Learning; Neural Networks and Deep Learning; Data Analytics and Mining; Time Series Analysis; Stochastic Processes; Financial Mathematics; Algorithm Design and Analysis.',
  },
];
