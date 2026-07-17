import { experience } from '../data/experience';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';

export function Experience() {
  return (
    <section id="experience" className="flex scroll-mt-20 flex-col gap-5">
      <SectionLabel>Experience</SectionLabel>
      <div className="flex flex-col">
        {experience.map((item) => (
          <Reveal
            key={item.role}
            className="grid grid-cols-1 gap-2 border-t border-line py-6 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <div className="pt-0.5 text-[13px] font-semibold text-faint">{item.period}</div>
            <div>
              <div className="text-[17px] font-bold">{item.role}</div>
              <div className="mt-0.5 text-[13px] text-faint">{item.org}</div>
              <p className="m-0 mt-2.5 max-w-[600px] text-[14.5px] leading-[1.6] text-muted [text-wrap:pretty]">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
