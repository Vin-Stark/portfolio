export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  body: string;
}

export const experience: ExperienceItem[] = [
  {
    period: 'May 2024 — Aug 2026',
    role: 'Software Developer, World Bank Group',
    org: 'Contractor via Bahwan Cybertek',
    body: 'Owned features end-to-end — SQL Server schema through C#/.NET API to Angular UI — on a grant management platform serving five concurrent trust funds ($1B+ portfolio). Designed 20+ relational schemas, shipped 100+ REST API endpoints, and fixed recurring production failures in multi-stage approval and transaction-routing logic. Built template routing and scheduled reminder jobs, shipping daily with QA and business analysts in an Agile/Scrum team.',
  },
];
