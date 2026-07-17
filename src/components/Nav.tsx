import { navLinks, site } from '../data/site';
import type { Theme } from '../hooks/useTheme';

interface NavProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Nav({ theme, onToggleTheme }: NavProps) {
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-[var(--nav)] backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center justify-between px-8 py-3.5">
        <a href="#top" className="text-[15px] font-bold text-ink" aria-label="Back to top">
          {site.initials}
        </a>
        <div className="flex items-center gap-[26px] text-[13.5px]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${link.mobile ? 'inline' : 'hidden sm:inline'} text-muted transition-colors hover:text-ink`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="font-semibold text-accent transition-colors hover:text-ink">
            Contact
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="-my-2 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-base text-ink transition-colors hover:border-accent"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </div>
    </nav>
  );
}
