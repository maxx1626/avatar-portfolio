import { useMemo, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ABOUT_DECORATIONS, PROFILE } from '../data/portfolio';
import { useFitFontSize } from '../hooks/useFitFontSize';
import { AssetSlot } from './AssetSlot';
import { ContactButton } from './ContactButton';

interface RevealCharProps {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

function RevealChar({ char, progress, start, end }: RevealCharProps) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

/**
 * Character-by-character scroll opacity reveal (20% -> 100%, left to right, line by line)
 * while keeping whole words intact during wrapping.
 */
function ScrollRevealParagraph({ text }: { text: string }) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 85%', 'end 48%'],
  });

  const { words, totalChars } = useMemo(() => {
    const tokens = text.split(' ');
    let runningIndex = 0;
    const mapped = tokens.map((word) => {
      const startIndex = runningIndex;
      const chars = Array.from(word).map((char, i) => ({
        char,
        index: startIndex + i,
      }));
      runningIndex += word.length + 1; // +1 for space
      return { word, chars, startIndex };
    });
    return { words: mapped, totalChars: runningIndex };
  }, [text]);

  if (shouldReduceMotion) {
    return (
      <p
        ref={paragraphRef}
        className="m-0 mx-auto text-center font-semibold text-[#D7E2EA] text-[clamp(18px,4.5vw,22px)] leading-[1.65] md:text-[max(16px,1.63vw)] md:leading-[max(28px,2.853vw)] max-w-[92%] md:max-w-[45.177vw]"
      >
        {text}
      </p>
    );
  }

  return (
    <p
      ref={paragraphRef}
      className="m-0 mx-auto text-center font-semibold text-[#D7E2EA] text-[clamp(18px,4.5vw,22px)] leading-[1.65] md:text-[max(16px,1.63vw)] md:leading-[max(28px,2.853vw)] max-w-[92%] md:max-w-[45.177vw]"
    >
      {words.map(({ word, chars, startIndex }, wIdx) => (
        <span key={`${word}-${startIndex}`}>
          <span className="inline-block whitespace-nowrap">
            {chars.map(({ char, index }) => {
              const start = index / Math.max(totalChars, 1);
              const end = Math.min(1, (index + 3) / Math.max(totalChars, 1));
              return (
                <RevealChar
                  key={`${char}-${index}`}
                  char={char}
                  progress={scrollYProgress}
                  start={start}
                  end={end}
                />
              );
            })}
          </span>
          {wIdx < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </p>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // "ABOUT ME" spans ~57% of width on desktop canvas.
  const headingSize = useFitFontSize(sectionRef, headingRef, {
    ratio: 0.57,
    minPx: 46,
    maxPx: 220,
    fallbackPx: 140,
  });

  const slideEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#0A0A0A] pt-16 pb-32 md:pt-[7vw] md:pb-[16vw] overflow-x-clip"
    >
      {/* 4 glossy 3D decoration slots (hidden on tiny phones where they'd crowd text, shown md+) */}
      {/* Top-left: Moon (~160px, x 100 -> 6.793vw) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: -72 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: slideEase }}
        className="hidden md:block pointer-events-none select-none absolute left-[6.793vw] top-[15vw] w-[10.87vw] aspect-square z-10"
      >
        <AssetSlot
          src={ABOUT_DECORATIONS.moon.src}
          alt={ABOUT_DECORATIONS.moon.alt}
          label="MOON"
          sublabel="160×160"
          variant="transparent"
          imgClassName="w-full h-full object-contain"
          className="w-full h-full rounded-[24px]"
        />
      </motion.div>

      {/* Top-right: Toy block (~200px, x 1218 -> right 3.668vw) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: 72 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, delay: 0.08, ease: slideEase }}
        className="hidden md:block pointer-events-none select-none absolute right-[3.668vw] top-[18vw] w-[13.587vw] aspect-square z-10"
      >
        <AssetSlot
          src={ABOUT_DECORATIONS.block.src}
          alt={ABOUT_DECORATIONS.block.alt}
          label="BLOCK"
          sublabel="200×200"
          variant="transparent"
          imgClassName="w-full h-full object-contain"
          className="w-full h-full rounded-[24px]"
        />
      </motion.div>

      {/* Bottom-left: Smiley (~200x220, x 150 -> 10.19vw) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: -72 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, delay: 0.12, ease: slideEase }}
        className="hidden md:block pointer-events-none select-none absolute left-[10.19vw] bottom-[17vw] w-[13.587vw] aspect-[200/220] z-10"
      >
        <AssetSlot
          src={ABOUT_DECORATIONS.smiley.src}
          alt={ABOUT_DECORATIONS.smiley.alt}
          label="SMILEY"
          sublabel="200×220"
          variant="transparent"
          imgClassName="w-full h-full object-contain"
          className="w-full h-full rounded-[24px]"
        />
      </motion.div>

      {/* Bottom-right: Cursor arrow (~165x155, x 1115 -> right 13.043vw) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: 72 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, delay: 0.16, ease: slideEase }}
        className="hidden md:block pointer-events-none select-none absolute right-[13.043vw] bottom-[16vw] w-[11.209vw] aspect-[165/155] z-10"
      >
        <AssetSlot
          src={ABOUT_DECORATIONS.cursor.src}
          alt={ABOUT_DECORATIONS.cursor.alt}
          label="CURSOR"
          sublabel="165×155"
          variant="transparent"
          imgClassName="w-full h-full object-contain"
          className="w-full h-full rounded-[24px]"
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center px-5">
        <h2
          ref={headingRef}
          style={{ fontSize: `${headingSize}px` }}
          className="heading-gradient font-black uppercase whitespace-nowrap leading-none tracking-[-0.03em] text-center m-0 mb-10 md:mb-[5.5vw]"
        >
          ABOUT ME
        </h2>

        <ScrollRevealParagraph text={PROFILE.aboutParagraph} />

        {/* CONTACT ME button centered ~135px (9.171vw) below paragraph */}
        <div className="mt-16 md:mt-[9.171vw]">
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
