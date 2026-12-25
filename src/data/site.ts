export const site = {
  initials: 'VP',
  name: 'Vinson Polumati',
  email: 'polumativinson@gmail.com',
  github: 'https://github.com/Vin-Stark',
  linkedin: 'https://www.linkedin.com/in/vinsonpolumati/',
  resume: '/resume.pdf',
} as const;

export const navLinks = [
  { href: '#projects', label: 'Projects', mobile: true },
  { href: '#experience', label: 'Experience', mobile: false },
  { href: '#skills', label: 'Skills', mobile: false },
  { href: '#about', label: 'About', mobile: false },
] as const;

export const heroStats = [
  { value: '$1B+', label: 'portfolio served' },
  { value: '100+', label: 'REST APIs built' },
  { value: '20+', label: 'DB schemas designed' },
  { value: '5', label: 'trust-fund portfolios' },
] as const;
