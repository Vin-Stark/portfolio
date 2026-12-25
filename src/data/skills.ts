export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'C#', 'Python', 'SQL', 'Java'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Angular', 'HTML', 'CSS', 'React Router', 'Vite'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', '.NET / ASP.NET Core', 'REST API design', 'WebSockets', 'JWT auth'],
  },
  {
    title: 'Data & cloud',
    items: ['PostgreSQL', 'SQL Server', 'NoSQL data modeling', 'AWS (EC2, S3)'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Playwright', 'Unix / Linux', 'Agile / Scrum'],
  },
];
