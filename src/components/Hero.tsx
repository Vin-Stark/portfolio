import { heroStats, site } from '../data/site';

export function Hero() {
  return (
    <header
      id="top"
      className="relative flex flex-col items-center gap-[22px] overflow-hidden px-8 pb-[72px] pt-[84px] text-center"
    >
      {/* Radial accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(closest-side, var(--accent-soft), transparent)' }}
      />
      {/* Floating decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-10 h-2.5 w-2.5 rounded-[3px] bg-accent opacity-35"
        style={{ animation: 'vpFloat 7s ease-in-out infinite' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[14%] top-[150px] h-3.5 w-3.5 rounded-full border-2 border-accent opacity-30"
        style={{ animation: 'vpFloat 9s ease-in-out 1s infinite' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[90px] left-[20%] h-2 w-2 rounded-full bg-faint opacity-30"
        style={{ animation: 'vpFloat 8s ease-in-out 2s infinite' }}
      />

      <h1
        className="m-0 w-full max-w-[760px] text-balance text-[clamp(34px,5vw,52px)] font-bold leading-[1.12] tracking-[-0.02em]"
        style={{ animation: 'vpFadeUp 0.8s cubic-bezier(0.22,0.61,0.36,1) 0.1s both' }}
      >
        Hi, I'm Vinson.
        <br />
        <span className="font-semibold text-faint">
          I built infrastructure for the World Bank Group.
        </span>
      </h1>

      <p
        className="m-0 w-full max-w-[540px] text-[17px] leading-[1.6] text-muted [text-wrap:pretty]"
        style={{ animation: 'vpFadeUp 0.8s cubic-bezier(0.22,0.61,0.36,1) 0.22s both' }}
      >
        Full-stack developer with 2+ years on a $1B+ trust-fund portfolio. Incoming MS Data
        Science (Financial Engineering) student at George Mason. Seeking Summer 2027 SDE
        internships.
      </p>

      <div
        className="mt-2 flex w-full flex-wrap justify-center gap-3"
        style={{ animation: 'vpFadeUp 0.8s cubic-bezier(0.22,0.61,0.36,1) 0.34s both' }}
      >
        <a
          href="#projects"
          className="rounded-full bg-accent px-[26px] py-[13px] text-[14.5px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          See my work
        </a>
        <a
          href={site.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line bg-card px-[26px] py-[13px] text-[14.5px] font-semibold text-ink transition-colors hover:border-accent"
        >
          Resume
        </a>
      </div>

      <div
        className="mt-[34px] flex w-full flex-wrap justify-center gap-x-9 gap-y-6"
        style={{ animation: 'vpFadeUp 0.8s cubic-bezier(0.22,0.61,0.36,1) 0.46s both' }}
      >
        {heroStats.map((stat) => (
          <div key={stat.label}>
            <div className="text-[26px] font-extrabold">{stat.value}</div>
            <div className="text-xs text-faint">{stat.label}</div>
          </div>
        ))}
      </div>
    </header>
  );
}
