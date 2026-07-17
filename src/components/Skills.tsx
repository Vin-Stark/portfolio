import { skills } from '../data/skills';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';
import { Tag } from './Tag';

export function Skills() {
  return (
    <section id="skills" className="flex scroll-mt-20 flex-col gap-5">
      <SectionLabel>Skills</SectionLabel>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {skills.map((group) => (
          <Reveal
            key={group.title}
            className="rounded-2xl border border-line bg-card p-[22px_24px] transition-[transform,box-shadow] duration-[450ms] ease-soft hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]"
          >
            <h3 className="mb-3 text-sm font-bold">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
