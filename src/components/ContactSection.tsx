import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { useFitFontSize } from '../hooks/useFitFontSize';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const headingSize = useFitFontSize(sectionRef, headingRef, {
    ratio: 0.56,
    minPx: 48,
    maxPx: 220,
    fallbackPx: 140,
  });

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative z-40 w-full bg-[#0A0A0A] border-t border-[#D7E2EA]/10 pt-20 pb-14 md:pt-[10vw] md:pb-[5vw] px-6 md:px-[6.182vw] overflow-x-clip"
    >
      <div className="flex flex-col items-center text-center">
        <motion.h2
          ref={headingRef}
          initial={shouldReduceMotion ? false : { opacity: 0.2, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontSize: `${headingSize}px` }}
          className="heading-gradient font-black uppercase leading-none tracking-[-0.03em] text-center m-0 whitespace-nowrap"
        >
          CONTACT
        </motion.h2>

        <p className="mt-8 md:mt-[3.2vw] m-0 text-[#D7E2EA]/80 font-normal uppercase tracking-[0.08em] text-[clamp(14px,3.8vw,18px)] md:text-[max(14px,1.495vw)]">
          {PROFILE.location}
        </p>

        {/* Both email addresses as mailto links */}
        <div className="mt-10 md:mt-[3.8vw] flex flex-col gap-5 md:gap-[1.6vw] items-center">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[11px] md:text-[max(11px,0.88vw)] uppercase tracking-[0.16em] text-[#D7E2EA]/45 font-medium">
              Personal
            </span>
            <a
              href={`mailto:${PROFILE.personalEmail}`}
              className="text-[#D7E2EA] hover:text-white font-semibold text-[clamp(18px,4.8vw,28px)] md:text-[max(18px,2.038vw)] tracking-[0.01em] transition-colors underline decoration-[#D7E2EA]/30 hover:decoration-white underline-offset-4 break-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
            >
              {PROFILE.personalEmail}
            </a>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-[11px] md:text-[max(11px,0.88vw)] uppercase tracking-[0.16em] text-[#D7E2EA]/45 font-medium">
              Student
            </span>
            <a
              href={`mailto:${PROFILE.studentEmail}`}
              className="text-[#D7E2EA] hover:text-white font-semibold text-[clamp(18px,4.8vw,28px)] md:text-[max(18px,2.038vw)] tracking-[0.01em] transition-colors underline decoration-[#D7E2EA]/30 hover:decoration-white underline-offset-4 break-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
            >
              {PROFILE.studentEmail}
            </a>
          </div>
        </div>

        {/* LinkedIn and GitHub buttons */}
        <div className="mt-12 md:mt-[4.8vw] flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-[1.5vw]">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-contact-primary inline-flex items-center justify-center rounded-full text-white font-bold uppercase whitespace-nowrap no-underline w-[220px] h-[56px] text-[15px] tracking-[1.5px] md:w-[16.372vw] md:h-[4.348vw] md:min-w-[180px] md:min-h-[48px] md:text-[max(13px,1.223vw)] md:tracking-[0.09vw]"
          >
            LINKEDIN
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-pill inline-flex items-center justify-center rounded-full font-bold uppercase whitespace-nowrap no-underline w-[220px] h-[56px] text-[15px] tracking-[1.5px] md:w-[16.372vw] md:h-[4.348vw] md:min-w-[180px] md:min-h-[48px] md:text-[max(13px,1.223vw)] md:tracking-[0.136vw]"
          >
            GITHUB
          </a>
        </div>

        {/* Bottom metadata line */}
        <div className="mt-20 md:mt-[7vw] pt-6 md:pt-[2vw] border-t border-[#D7E2EA]/10 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] md:text-[max(12px,0.951vw)] text-[#D7E2EA]/45 uppercase tracking-[0.08em]">
          <span>{PROFILE.fullName}</span>
          <span>
            {PROFILE.degree} · {PROFILE.specialization}
          </span>
        </div>
      </div>
    </footer>
  );
}
