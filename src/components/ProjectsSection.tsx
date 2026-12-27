import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useFitFontSize } from '../hooks/useFitFontSize';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  // Earlier cards scale down ~2.5% per card stacked on top of them.
  const cardsAbove = total - 1 - index;
  const targetScale = 1 - cardsAbove * 0.025;
  const startRange = index / total;
  const scale = useTransform(
    progress,
    [startRange, 1],
    shouldReduceMotion ? [1, 1] : [1, targetScale]
  );

  // Sticky top offset: each new card sticks ~33px (2.242vw) lower so prior top edges remain visible.
  const desktopTop = `calc(3vw + ${index * 2.242}vw)`;

  return (
    <div
      className="sticky w-full flex justify-center mb-10 md:mb-[4.5vw] last:mb-0"
      style={{
        top: desktopTop,
        zIndex: 10 + index,
      }}
    >
      <motion.article
        style={{
          scale,
          transformOrigin: 'top center',
        }}
        className="w-full md:w-[93.071vw] md:min-h-[56.726vw] bg-[#0A0A0A] border-2 border-[#D7E2EA] rounded-[40px] md:rounded-[6.114vw] p-6 sm:p-8 md:px-[4.4vw] md:py-[3.5vw] flex flex-col justify-between gap-7 md:gap-[2.6vw] will-change-transform shadow-[0_-18px_60px_rgba(0,0,0,0.65)]"
      >
        {/* Card header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-[3vw]">
            <span className="shrink-0 font-black tabular-nums text-[#D7E2EA] leading-[0.86] text-[clamp(52px,15vw,76px)] md:text-[max(64px,9.511vw)]">
              {project.number}
            </span>
            <div className="flex flex-col justify-center">
              <span className="font-bold uppercase text-[#D7E2EA] leading-[1.15] text-[clamp(16px,4.2vw,20px)] md:text-[max(15px,1.834vw)]">
                {project.category}
              </span>
              <h3 className="m-0 font-normal text-[#D7E2EA] leading-[1.2] text-[clamp(18px,4.6vw,22px)] md:text-[max(16px,1.902vw)]">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-center">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pill inline-flex items-center justify-center rounded-full font-bold uppercase no-underline whitespace-nowrap w-[160px] h-[48px] text-[13px] tracking-[1.6px] md:w-[13.5vw] md:h-[4.416vw] md:min-w-[140px] md:min-h-[46px] md:text-[max(11px,1.02vw)] md:tracking-[0.12vw]"
            >
              VIEW GITHUB
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pill inline-flex items-center justify-center rounded-full font-bold uppercase no-underline whitespace-nowrap w-[160px] h-[48px] text-[13px] tracking-[1.6px] md:w-[14.2vw] md:h-[4.416vw] md:min-w-[148px] md:min-h-[46px] md:text-[max(11px,1.02vw)] md:tracking-[0.12vw]"
            >
              LIVE PROJECT
            </a>
          </div>
        </div>

        {/* Image grid: 24px (1.63vw) gap, 70px (4.755vw) radius desktop, 1 column mobile */}
        <div className="grid grid-cols-1 md:grid-cols-[40fr_60fr] gap-4 md:gap-[1.63vw] w-full">
          {/* Left column: 2 stacked visuals (235px and 322px tall) */}
          <div className="flex flex-col gap-4 md:gap-[1.63vw]">
            <div className="w-full h-[180px] sm:h-[220px] md:h-[15.965vw] rounded-[24px] md:rounded-[4.755vw] overflow-hidden border border-white/10">
              <ProjectVisual variant={project.visuals.topLeft} />
            </div>
            <div className="w-full h-[220px] sm:h-[260px] md:h-[21.875vw] rounded-[24px] md:rounded-[4.755vw] overflow-hidden border border-white/10">
              <ProjectVisual variant={project.visuals.bottomLeft} />
            </div>
          </div>

          {/* Right column: 1 tall visual matching combined height (235 + 24 + 322 = 581px -> 39.47vw) */}
          <div className="w-full h-[260px] sm:h-[320px] md:h-[39.47vw] rounded-[24px] md:rounded-[4.755vw] overflow-hidden border border-white/10">
            <ProjectVisual variant={project.visuals.right} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const headingSize = useFitFontSize(sectionRef, headingRef, {
    ratio: 0.52,
    minPx: 48,
    maxPx: 220,
    fallbackPx: 140,
  });

  // Heading fades from dim to full as it enters.
  const { scrollYProgress: headingProgress } = useScroll({
    target: headingRef,
    offset: ['start 95%', 'center 52%'],
  });
  const headingOpacity = useTransform(
    headingProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.18, 1]
  );

  // Stack scroll progress drives the scale-down of earlier cards.
  const { scrollYProgress: stackProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-30 -mt-10 md:-mt-[4.755vw] w-full bg-[#0A0A0A] rounded-t-[36px] md:rounded-t-[4.755vw] pt-20 pb-20 md:pt-[10vw] md:pb-[10vw] px-4 md:px-0 overflow-x-clip"
    >
      {/* Centered gradient heading "PROJECT" fading from dim to full */}
      <div className="flex justify-center mb-14 md:mb-[7.5vw]">
        <motion.h2
          ref={headingRef}
          style={{
            fontSize: `${headingSize}px`,
            opacity: headingOpacity,
          }}
          className="heading-gradient font-black uppercase leading-none tracking-[-0.03em] text-center m-0 whitespace-nowrap"
        >
          PROJECT
        </motion.h2>
      </div>

      {/* 3 stacked sticky project cards */}
      <div ref={stackRef} className="relative w-full pb-12 md:pb-[6vw]">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={PROJECTS.length}
            progress={stackProgress}
          />
        ))}
      </div>
    </section>
  );
}
