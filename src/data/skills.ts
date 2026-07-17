export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'C#', 'Java'],
  },
  {
    title: 'Frontend & backend',
    items: ['React', 'Angular', 'Node.js', '.NET / ASP.NET Core', 'REST APIs', 'WebSockets'],
  },
  {
    title: 'Data & ML',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'FinBERT', 'XGBoost'],
  },
  {
    title: 'Databases & tools',
    items: ['SQL Server', 'PostgreSQL', 'Git', 'Jira', 'Agile / Scrum'],
  },
];
