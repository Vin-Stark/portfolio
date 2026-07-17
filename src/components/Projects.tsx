import { projects } from '../data/projects';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';
import { Tag } from './Tag';

export function Projects() {
  return (
    <section id="projects" className="flex scroll-mt-20 flex-col gap-5">
      <SectionLabel>Featured projects</SectionLabel>

      {projects.map((project) => (
        <Reveal
          key={project.name}
          className="flex flex-col gap-3.5 rounded-[18px] border border-line bg-card p-[32px_34px] transition-[transform,box-shadow] duration-[450ms] ease-soft hover:-translate-y-[5px] hover:shadow-[0_18px_44px_rgba(0,0,0,0.09)]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="text-[22px] font-bold">{project.name}</h3>
            {project.links ? (
              <div className="flex gap-4 text-[13px] font-semibold">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ) : (
              project.meta && (
                <span className="text-xs font-semibold text-faint">{project.meta}</span>
              )
            )}
          </div>

          <p className="m-0 max-w-[640px] text-[15px] leading-[1.6] text-muted [text-wrap:pretty]">
            {project.hook}
          </p>

          {project.details && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px] text-[13.5px] leading-[1.55] text-muted">
              {project.details.map((detail) => (
                <div key={detail.label}>
                  <div className="mb-1 font-semibold text-ink">{detail.label}</div>
                  {detail.body}
                </div>
              ))}
            </div>
          )}

          <div className="mt-0.5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </Reveal>
      ))}
    </section>
  );
}
