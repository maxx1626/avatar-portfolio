import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILLS } from '../data/portfolio';
import { useFitFontSize } from '../hooks/useFitFontSize';

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // "SKILLS" spans ~52% of the section width on desktop canvas.
  const headingSize = useFitFontSize(sectionRef, headingRef, {
    ratio: 0.52,
    minPx: 48,
    maxPx: 220,
    fallbackPx: 140,
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-20 -mt-10 md:-mt-[4.755vw] w-full bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[36px] md:rounded-t-[4.755vw] pt-20 pb-28 md:pt-[10vw] md:pb-[16vw] overflow-x-clip"
    >
      {/* Centered solid dark heading */}
      <div className="flex justify-center px-5 mb-14 md:mb-[8.5vw]">
        <h2
          ref={headingRef}
          style={{ fontSize: `${headingSize}px` }}
          className="font-black uppercase text-[#0C0C0C] leading-none tracking-[-0.03em] text-center m-0 whitespace-nowrap"
        >
          SKILLS
        </h2>
      </div>

      {/* Skills list spanning x 128 to 1348 (left 8.696vw, right 8.424vw) */}
      <div className="px-6 md:pl-[8.696vw] md:pr-[8.424vw]">
        <div className="border-t border-[#E0E0E0]">
          {SKILLS.map((skill, idx) => (
            <motion.article
              key={skill.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-b border-[#E0E0E0] py-10 md:py-0 md:min-h-[18.342vw] flex flex-col md:flex-row md:items-center gap-4 md:gap-[4.6vw]"
            >
              {/* Huge number 01–04 */}
              <div className="shrink-0 font-black tabular-nums text-[#0C0C0C] leading-[0.88] text-[clamp(56px,16vw,84px)] md:text-[max(68px,9.511vw)] md:w-[13.5vw]">
                {skill.number}
              </div>

              {/* Title + Description */}
              <div className="flex flex-col gap-2 md:gap-[0.9vw]">
                <h3 className="m-0 font-semibold uppercase text-[#0C0C0C] leading-[1.15] tracking-[-0.01em] text-[clamp(20px,5.2vw,26px)] md:text-[max(18px,2.038vw)]">
                  {skill.title}
                </h3>
                <p className="m-0 font-light text-[#666666] text-[clamp(16px,4.2vw,19px)] leading-[1.55] md:text-[max(15px,1.563vw)] md:leading-[max(24px,2.649vw)] md:max-w-[54.348vw]">
                  {skill.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
