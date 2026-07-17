import { site } from '../data/site';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20">
      <Reveal className="flex flex-col items-center gap-4 rounded-[22px] bg-accent-soft p-[56px_40px] text-center">
        <h2 className="m-0 text-[30px] font-bold tracking-[-0.01em]">Let's talk.</h2>
        <p className="m-0 max-w-[420px] text-[15px] text-muted [text-wrap:pretty]">
          Open to Summer 2027 SDE internships in fintech and big tech.
        </p>
        <div className="mt-1.5 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-accent px-[26px] py-[13px] text-[14.5px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            {site.email}
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line bg-card px-[26px] py-[13px] text-[14.5px] font-semibold text-ink transition-colors hover:border-accent"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line bg-card px-[26px] py-[13px] text-[14.5px] font-semibold text-ink transition-colors hover:border-accent"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
