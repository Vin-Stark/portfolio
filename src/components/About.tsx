import { HoopsGame } from './HoopsGame';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';

export function About() {
  return (
    <section id="about" className="flex scroll-mt-20 flex-col gap-5">
      <SectionLabel>About</SectionLabel>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] items-start gap-6">
        <Reveal
          as="p"
          className="m-0 max-w-[560px] text-base leading-[1.7] text-muted [text-wrap:pretty]"
        >
          I like systems where correctness matters — money moving between funds, approvals that
          can't be skipped, data that has to reconcile. Outside of engineering I've coached a
          high-school basketball team and taught guitar to kids in my community, which is where I
          learned that explaining things clearly is most of the job. I've also solved 150+ medium and hard
          data structures and algorithms problems.
          <br />
          <br />
          <span className="text-sm text-faint">
            Speaking of coaching basketball — grab the ball in the court and see if you can score
            on me.
          </span>
        </Reveal>
        <Reveal className="flex flex-col gap-2.5 rounded-[18px] border border-line bg-card p-[18px]">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-bold">Pickup game 🏀</span>
            <span className="text-xs text-faint">drag the ball · release to shoot</span>
          </div>
          <HoopsGame />
        </Reveal>
      </div>
    </section>
  );
}
