export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectDetail {
  label: string;
  body: string;
}

export interface Project {
  name: string;
  hook: string;
  tags: string[];
  /** Optional rich problem/approach/impact breakdown. */
  details?: ProjectDetail[];
  /** External links (live demo, GitHub). */
  links?: ProjectLink[];
  /** Small right-aligned meta line when there are no links. */
  meta?: string;
}

export const projects: Project[] = [
  {
    name: 'Tailr',
    hook: 'An AI platform that scores your resume against live job descriptions before a recruiter ever sees it.',
    links: [
      { label: 'Live demo ↗', href: 'https://job-app-os.vercel.app/' },
      { label: 'GitHub ↗', href: 'https://github.com/Vin-Stark/job-app-os' },
    ],
    details: [
      {
        label: 'Problem',
        body: 'Applicants send resumes into ATS black boxes with no feedback and no pipeline visibility.',
      },
      {
        label: 'Approach',
        body: 'Normalized PostgreSQL schema for application state; OpenAI API for resume tailoring and ATS-scoring logic.',
      },
      {
        label: 'Impact',
        body: 'Solo-built and production-deployed — scoring, tailoring, pipeline tracking, and recruiter outreach in one tool.',
      },
    ],
    tags: ['React', 'TypeScript', 'Node / Express', 'PostgreSQL', 'OpenAI API'],
  },
  {
    name: 'World Bank grant management systems',
    hook: 'Financial systems managing five trust-fund portfolios — KGGTF, KWPF, CWPF, AF, GAFSP — with $1B+ in assets.',
    meta: 'Enterprise · via Bahwan Cybertek',
    details: [
      {
        label: 'Problem',
        body: 'Fund management, reporting, and reconciliation workflows spread across teams and manual processes.',
      },
      {
        label: 'Approach',
        body: 'Designed 20+ relational schemas and 100+ REST APIs; built transaction routing, role-based contact resolution, and multi-stage approval workflows.',
      },
      {
        label: 'Impact',
        body: 'Automated fund management, reporting, and reconciliation workflows across all five portfolios.',
      },
    ],
    tags: ['C# / .NET', 'SQL Server', 'Angular', 'React'],
  },
];
