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
        body: 'Normalized PostgreSQL schema with each application modeled as an explicit state machine; Claude API integration that validates every model output before it reaches the user.',
      },
      {
        label: 'Impact',
        body: 'Solo-built and deployed to production — resume scoring, application tracking, and automated recruiter outreach in one tool, with Playwright browser QA.',
      },
    ],
    tags: ['React', 'TypeScript', 'Node / Express', 'PostgreSQL', 'AWS', 'Claude API'],
  },
  {
    name: 'World Bank grant management systems',
    hook: 'A grant management platform serving five concurrent World Bank trust funds — a $1B+ portfolio.',
    meta: 'Enterprise · via Bahwan Cybertek',
    details: [
      {
        label: 'Problem',
        body: 'Recurring production failures in the multi-stage approval and transaction-routing logic that five trust-fund teams depend on.',
      },
      {
        label: 'Approach',
        body: 'Traced and fixed failures across stored procedures, C# web jobs, and Angular; added entity-type-based routing to select the correct post-approval templates.',
      },
      {
        label: 'Impact',
        body: 'Restored reliability for all five teams, on a platform where I designed 20+ schemas and shipped 100+ REST API endpoints.',
      },
    ],
    tags: ['C# / .NET', 'SQL Server', 'Angular', 'TypeScript'],
  },
  {
    name: 'ReflectX Health — Provider Dashboard',
    hook: "A provider dashboard for Persistent Technology's Reflect XR and Reflect Mobile platform.",
    meta: '2nd Place · GMU Challenge X',
    details: [
      {
        label: 'Problem',
        body: 'Provider screens had to be built on mock data, then move to a live backend without rework.',
      },
      {
        label: 'Approach',
        body: 'Separated UI from data access with a service layer (API, auth, and patient services) behind login, patient search and filters, and patient detail views.',
      },
      {
        label: 'Impact',
        body: 'Won 2nd place at GMU Challenge X. Owned the React frontend and integration on a 4-person team.',
      },
    ],
    tags: ['React 18', 'Vite', 'React Router'],
  },
  {
    name: 'Real-Time Chat Application',
    hook: 'A full-stack messaging app with real-time delivery, authentication, and persistent history.',
    meta: '2025',
    details: [
      {
        label: 'Problem',
        body: 'Messages need to arrive instantly, stay private to signed-in users, and survive a refresh.',
      },
      {
        label: 'Approach',
        body: '.NET backend with JWT authentication and message history in SQL Server; React client connected over WebSockets.',
      },
    ],
    tags: ['React', '.NET', 'SQL Server', 'WebSockets'],
  },
];
