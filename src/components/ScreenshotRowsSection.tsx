import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SHOWCASE_ROW_1, SHOWCASE_ROW_2 } from '../data/portfolio';
import { ShowcaseCard, type ShowcaseItem } from './ShowcaseCard';

function buildRepeatedItems(items: ShowcaseItem[], copies = 4) {
  const repeated: Array<ShowcaseItem & { key: string }> = [];
  for (let c = 0; c < copies; c += 1) {
    items.forEach((item, i) => {
      repeated.push({ ...item, key: `${c}-${i}-${item.id}` });
    });
  }
  return repeated;
}

const ROW_1_ITEMS = buildRepeatedItems(SHOWCASE_ROW_1, 4);
const ROW_2_ITEMS = buildRepeatedItems(SHOWCASE_ROW_2, 4);

export function ScreenshotRowsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [travelPx, setTravelPx] = useState(420);

  // Scroll-linked opposite motion at ~0.3x scroll distance through the section.
  useEffect(() => {
    const computeTravel = () => {
      const el = sectionRef.current;
      if (!el) return;
      const totalScrollSpan = el.offsetHeight + window.innerHeight;
      setTravelPx(Math.round(totalScrollSpan * 0.3));
    };
    computeTravel();
    window.addEventListener('resize', computeTravel);
    return () => window.removeEventListener('resize', computeTravel);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Row 1 moves RIGHT as user scrolls down; Row 2 moves LEFT.
  const row1X = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-travelPx * 0.5, travelPx * 0.5]
  );
  const row2X = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [travelPx * 0.5, -travelPx * 0.5]
  );

  return (
    <section
      ref={sectionRef}
      aria-label="GitHub projects showcase gallery"
      className="relative w-full bg-[#0A0A0A] overflow-x-clip py-20 md:py-[11vw] flex flex-col gap-[15px] md:gap-[1.019vw]"
    >
      {/* Row 1: moves RIGHT on scroll */}
      <div className="w-full overflow-x-clip flex justify-center">
        <motion.div
          style={{ x: row1X }}
          className="flex flex-nowrap gap-[15px] md:gap-[1.019vw] w-max will-change-transform"
        >
          {ROW_1_ITEMS.map((item) => (
            <ShowcaseCard key={item.key} item={item} />
          ))}
        </motion.div>
      </div>

      {/* Row 2: moves LEFT on scroll */}
      <div className="w-full overflow-x-clip flex justify-center">
        <motion.div
          style={{ x: row2X }}
          className="flex flex-nowrap gap-[15px] md:gap-[1.019vw] w-max will-change-transform"
        >
          {ROW_2_ITEMS.map((item) => (
            <ShowcaseCard key={item.key} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
