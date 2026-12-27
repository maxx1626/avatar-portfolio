import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { HERO_AVATAR, NAV_LINKS, PROFILE } from '../data/portfolio';
import { useFitFontSize } from '../hooks/useFitFontSize';
import { AssetSlot } from './AssetSlot';
import { ContactButton } from './ContactButton';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  // Check if device has a fine pointer (disable magnetic effect on touch screens).
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Auto-fit "HI, I'M MATHIVANAN" to span ~92% of the viewport width on one line.
  const headingSize = useFitFontSize(sectionRef, headingRef, {
    ratio: 0.916,
    minPx: 26,
    maxPx: 240,
    fallbackPx: 140,
  });

  // Magnetic mouse tracking for the 3D avatar (translate only, no rotation).
  // Max shift: ~70px sideways, ~80px up/down, scaled fluidly against the 1472px reference canvas.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 110, damping: 18, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 110, damping: 18, mass: 0.7 });

  const magneticActive = canHover && !shouldReduceMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magneticActive || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    const scale = Math.min(rect.width / 1472, 1.25);
    const maxShiftX = 70 * scale;
    const maxShiftY = 80 * scale;
    rawX.set(normX * maxShiftX);
    rawY.set(normY * maxShiftY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[100svh] h-[100svh] md:h-screen bg-[#0A0A0A] overflow-hidden flex flex-col justify-between"
    >
      {/* Non-sticky Navbar: text center around y=51px on 1472x1080 canvas */}
      <header className="relative z-30 w-full px-5 pt-5 md:pt-[2.2vw] md:px-[6.182vw]">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between w-full"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#D7E2EA] font-semibold uppercase tracking-[0.02em] leading-none text-[clamp(12px,3.2vw,16px)] md:text-[max(14px,1.698vw)] hover:text-white transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Big Heading behind the 3D avatar (z-10) */}
      <div
        className="pointer-events-none select-none absolute left-0 right-0 z-10 flex justify-center top-[16vh] md:top-[min(6.3vw,9vh)]"
        aria-hidden={false}
      >
        <h1
          ref={headingRef}
          style={{ fontSize: `${headingSize}px` }}
          className="heading-gradient font-black uppercase whitespace-nowrap leading-[0.88] tracking-[-0.03em] text-center m-0 py-[0.06em]"
        >
          {PROFILE.heroHeading}
        </h1>
      </div>

      {/* Centered 3D floating head avatar IN FRONT of the heading (z-20) with magnetic spring shift */}
      <div className="pointer-events-none absolute inset-x-0 z-20 flex justify-center top-[22vh] md:top-[min(9.6vw,13.2vh)]">
        <motion.div
          style={magneticActive ? { x: springX, y: springY } : undefined}
          className="relative w-[min(74vw,350px)] aspect-[720/805] md:w-[min(45.5vw,64vh)] will-change-transform"
        >
          <AssetSlot
            src={HERO_AVATAR.src}
            alt={HERO_AVATAR.alt}
            label="3D AVATAR"
            variant="transparent"
            loading="eager"
            imgClassName="w-full h-full object-contain object-center drop-shadow-[0_32px_68px_rgba(0,0,0,0.78)]"
            className="w-full h-full rounded-[32px]"
          />
        </motion.div>
      </div>

      {/* Bottom Row: left 3-line subtitle, right CONTACT ME button */}
      <div className="relative z-30 w-full flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between px-5 pb-7 md:px-[2.853vw] md:pb-[min(2.989vw,4.07vh)]">
        <p className="m-0 text-[#D7E2EA] font-normal uppercase text-[clamp(13px,3.2vw,16px)] leading-[1.45] md:text-[max(13px,1.359vw)] md:leading-[max(19px,1.97vw)] tracking-[0.01em] max-w-[34ch] md:max-w-none">
          {PROFILE.heroSubtitleLines.map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </p>

        <div className="self-start sm:self-end shrink-0">
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
