interface ContactButtonProps {
  className?: string;
  label?: string;
}

/**
 * Primary pill button "CONTACT ME"
 * Reference size on 1472px canvas: 241x64 -> 16.372vw x 4.348vw
 * Gradient at ~120deg (#18011F, #B600A8, #7621B0, #BE4C00)
 * 2px white inner outline, soft purple glow, white 18px bold uppercase, 1px letter-spacing.
 */
export function ContactButton({
  className = '',
  label = 'CONTACT ME',
}: ContactButtonProps) {
  return (
    <a
      href="#contact"
      className={`btn-contact-primary inline-flex items-center justify-center rounded-full text-white font-bold uppercase whitespace-nowrap no-underline select-none w-[200px] h-[54px] text-[15px] tracking-[1px] md:w-[16.372vw] md:h-[4.348vw] md:min-w-[170px] md:min-h-[46px] md:text-[max(13px,1.223vw)] md:tracking-[0.068vw] ${className}`}
    >
      {label}
    </a>
  );
}
