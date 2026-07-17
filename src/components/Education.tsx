import { education } from '../data/education';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';

export function Education() {
  return (
    <section id="education" className="flex scroll-mt-20 flex-col gap-5">
      <SectionLabel>Education</SectionLabel>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
        {education.map((item) => (
          <Reveal
            key={item.degree}
            className="rounded-2xl border border-line bg-card p-[24px_26px] transition-[transform,box-shadow] duration-[450ms] ease-soft hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]"
          >
            <div className="text-base font-bold">{item.degree}</div>
            <div className="mt-1 text-[13.5px] text-muted">{item.school}</div>
            <div className="mt-2 text-[12.5px] text-faint">{item.period}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
