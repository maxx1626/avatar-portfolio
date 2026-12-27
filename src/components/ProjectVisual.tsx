export type ProjectVisualKey =
  | 'cyber-seir'
  | 'cyber-defence'
  | 'cyber-network'
  | 'webx-palette'
  | 'webx-type'
  | 'webx-horizon'
  | 'madmaxx-stack'
  | 'madmaxx-profile'
  | 'madmaxx-horizon';

/**
 * Rich full-bleed visuals for each real GitHub project card (zero empty boxes).
 * Every piece of text/data matches what is actually implemented in Mathivanan's repos.
 */
export function ProjectVisual({ variant }: { variant: ProjectVisualKey }) {
  switch (variant) {
    /* 01: CYBERSHIELD AI */
    case 'cyber-seir':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(145deg,#070B18_0%,#0F172A_60%,#1E1B4B_100%)] p-5 md:p-[1.8vw] flex flex-col justify-between overflow-hidden">
          <div className="absolute -right-8 -top-8 w-[58%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,transparent_72%)]" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] md:text-[max(10px,0.78vw)] font-semibold uppercase tracking-[0.14em] text-cyan-300/85">
              SEIR Model
            </span>
            <span className="text-[10px] md:text-[max(10px,0.74vw)] font-medium text-[#D7E2EA]/55 uppercase tracking-[0.1em]">
              30–100 Virtual Nodes
            </span>
          </div>
          <svg
            viewBox="0 0 360 110"
            className="relative z-10 w-full h-[55%] overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M0,18 C65,20 115,44 175,68 C235,90 295,94 360,96"
              fill="none"
              stroke="rgba(125,211,252,0.85)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M0,98 C55,96 95,46 145,26 C195,8 250,58 360,94"
              fill="none"
              stroke="rgba(232,121,249,0.9)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M0,100 C80,98 140,86 198,60 C256,34 308,22 360,18"
              fill="none"
              stroke="rgba(52,211,153,0.9)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <div className="relative z-10 flex gap-3 md:gap-[1vw] text-[9px] md:text-[max(9px,0.72vw)] uppercase tracking-[0.1em] text-[#D7E2EA]/75">
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full bg-sky-300 inline-block" /> Susceptible
            </span>
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full bg-fuchsia-400 inline-block" /> Infected
            </span>
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Recovered
            </span>
          </div>
        </div>
      );

    case 'cyber-defence':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(150deg,#12061E_0%,#1F1033_55%,#0A192F_100%)] p-5 md:p-[2vw] flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#E879F9_1px,transparent_1px)] bg-[size:20px_20px]" />
          <div className="relative z-10">
            <span className="text-[10px] md:text-[max(10px,0.78vw)] font-semibold uppercase tracking-[0.14em] text-fuchsia-300/85">
              Defence Centre
            </span>
            <h4 className="mt-1 m-0 font-black uppercase text-white text-[clamp(18px,4.5vw,26px)] md:text-[max(16px,1.7vw)] leading-tight">
              Predict. Protect. Recover.
            </h4>
          </div>
          <div className="relative z-10 grid grid-cols-1 gap-2 md:gap-[0.65vw]">
            {[
              { label: '3D Network View', meta: 'Three.js r128' },
              { label: '5 Simulation Scenarios', meta: 'Seeded' },
              { label: 'Human-Approved Actions', meta: 'Audit Log' },
              { label: 'Local Auth & Hashing', meta: 'Web Crypto' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 md:px-[1vw] md:py-[0.6vw]"
              >
                <span className="text-[11px] md:text-[max(11px,0.86vw)] font-medium text-[#D7E2EA]">
                  {row.label}
                </span>
                <span className="text-[9px] md:text-[max(9px,0.68vw)] font-semibold uppercase tracking-[0.1em] text-cyan-300">
                  {row.meta}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'cyber-network':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(145deg,#04060E_0%,#0B1026_48%,#1B0B3B_100%)] overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(56,189,248,0.34)_0%,rgba(168,85,247,0.22)_36%,transparent_68%)]" />
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(125,211,252,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(125,211,252,0.28)_1px,transparent_1px)] bg-[size:42px_42px]" />
          <svg viewBox="0 0 600 500" className="relative z-10 w-[86%] h-[86%]" aria-hidden="true">
            {/* Links */}
            {[
              [300, 240, 140, 130],
              [300, 240, 460, 120],
              [300, 240, 125, 345],
              [300, 240, 470, 355],
              [300, 240, 300, 82],
              [300, 240, 300, 412],
              [140, 130, 300, 82],
              [460, 120, 300, 82],
              [140, 130, 125, 345],
              [460, 120, 470, 355],
              [125, 345, 300, 412],
              [470, 355, 300, 412],
            ].map(([x1, y1, x2, y2], i) => (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(165,243,252,0.42)"
                strokeWidth="2"
              />
            ))}
            {/* Shield ring */}
            <circle
              cx="300"
              cy="240"
              r="112"
              fill="none"
              stroke="rgba(192,132,252,0.4)"
              strokeWidth="2"
              strokeDasharray="10 8"
            />
            <circle
              cx="300"
              cy="240"
              r="62"
              fill="rgba(56,189,248,0.14)"
              stroke="rgba(56,189,248,0.75)"
              strokeWidth="2.5"
            />
            {/* Shield icon */}
            <path
              d="M300 202 L332 214 V240 C332 260 318 274 300 282 C282 274 268 260 268 240 V214 Z"
              fill="rgba(232,121,249,0.22)"
              stroke="#E879F9"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Satellite nodes */}
            {[
              [140, 130, '#38BDF8'],
              [460, 120, '#E879F9'],
              [125, 345, '#34D399'],
              [470, 355, '#38BDF8'],
              [300, 82, '#C084FC'],
              [300, 412, '#22D3EE'],
            ].map(([cx, cy, color], i) => (
              <g key={i}>
                <circle cx={cx as number} cy={cy as number} r="18" fill={`${color}26`} />
                <circle cx={cx as number} cy={cy as number} r="7" fill={color as string} />
              </g>
            ))}
          </svg>
          <div className="absolute bottom-5 left-6 right-6 md:bottom-[2vw] md:left-[2.2vw] md:right-[2.2vw] flex items-center justify-between text-[10px] md:text-[max(10px,0.8vw)] uppercase tracking-[0.14em] text-[#D7E2EA]/80 font-semibold">
            <span>Educational Cyber-Defence Sim</span>
            <span className="text-cyan-300">HTML · JS · Three.js</span>
          </div>
        </div>
      );

    /* 02: website.x */
    case 'webx-palette':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(135deg,#12091E_0%,#2A1444_100%)] p-5 md:p-[1.8vw] flex flex-col justify-between overflow-hidden">
          <span className="text-[10px] md:text-[max(10px,0.78vw)] font-semibold uppercase tracking-[0.14em] text-fuchsia-200/80">
            Visual System
          </span>
          <div className="grid grid-cols-4 gap-2.5 md:gap-[0.8vw] h-[52%]">
            <div className="rounded-2xl bg-[#0A0A0A] border border-white/15" />
            <div className="rounded-2xl bg-[#6B21A8]" />
            <div className="rounded-2xl bg-[#D946EF]" />
            <div className="rounded-2xl bg-[#E9D5FF]" />
          </div>
          <span className="text-[10px] md:text-[max(10px,0.76vw)] text-[#D7E2EA]/60 uppercase tracking-[0.1em]">
            Single-file Cinematic HTML Build
          </span>
        </div>
      );

    case 'webx-type':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(155deg,#190E2B_0%,#3B1E54_55%,#0F172A_100%)] p-5 md:p-[2vw] flex flex-col justify-between overflow-hidden">
          <div className="absolute -right-[10%] -bottom-[15%] w-[65%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(232,121,249,0.28)_0%,transparent_70%)]" />
          <span className="relative z-10 text-[10px] md:text-[max(10px,0.78vw)] font-semibold uppercase tracking-[0.14em] text-violet-200/80">
            website.x
          </span>
          <div className="relative z-10">
            <div className="font-black uppercase leading-[0.88] tracking-[-0.03em] text-white text-[clamp(30px,8vw,48px)] md:text-[max(28px,3.6vw)]">
              Cinematic
              <br />
              Portfolio
            </div>
            <p className="mt-3 m-0 text-[11px] md:text-[max(11px,0.88vw)] text-[#D7E2EA]/72 leading-[1.45] max-w-[26ch]">
              Responsive single-page portfolio built and deployed on Vercel.
            </p>
          </div>
        </div>
      );

    case 'webx-horizon':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(180deg,#1E1236_0%,#4C2A72_42%,#8E5BA8_72%,#26133B_100%)] overflow-hidden">
          {/* Glowing twilight moon orb */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[16%] w-[30%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,235,250,0.95)_0%,rgba(232,121,249,0.5)_52%,transparent_74%)]" />
          {/* Layered mountain silhouettes */}
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <path d="M0,330 Q180,220 380,295 T800,255 L800,500 L0,500 Z" fill="rgba(59,28,92,0.72)" />
            <path d="M0,385 Q220,275 450,350 T800,320 L800,500 L0,500 Z" fill="rgba(34,14,58,0.86)" />
            <path d="M0,435 Q280,360 540,420 T800,390 L800,500 L0,500 Z" fill="rgba(16,8,28,0.96)" />
          </svg>
          {/* Floating glass sphere */}
          <div className="absolute right-[14%] top-[28%] w-[16%] aspect-square rounded-full border border-white/30 bg-white/10 backdrop-blur-md shadow-[0_20px_50px_rgba(232,121,249,0.3)]" />
          <div className="absolute bottom-5 left-6 right-6 md:bottom-[2vw] md:left-[2.2vw] md:right-[2.2vw] flex items-center justify-between text-[10px] md:text-[max(10px,0.8vw)] uppercase tracking-[0.14em] text-white/85 font-semibold">
            <span>websitex-nu.vercel.app</span>
            <span>HTML · Vercel</span>
          </div>
        </div>
      );

    /* 03: MADMAXX-s-wesite */
    case 'madmaxx-stack':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(140deg,#1F1408_0%,#4A2B0A_60%,#120A04_100%)] p-5 md:p-[1.8vw] flex flex-col justify-between overflow-hidden">
          <span className="text-[10px] md:text-[max(10px,0.78vw)] font-semibold uppercase tracking-[0.14em] text-amber-200/85">
            Tech Stack
          </span>
          <div className="flex flex-wrap gap-2 md:gap-[0.65vw]">
            {['TypeScript', 'React', 'Modern Web', 'Vercel'].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-amber-200/25 bg-amber-300/10 px-3 py-1.5 text-[11px] md:text-[max(11px,0.84vw)] font-semibold text-amber-100"
              >
                {chip}
              </span>
            ))}
          </div>
          <span className="text-[10px] md:text-[max(10px,0.76vw)] text-amber-100/65 uppercase tracking-[0.1em]">
            Deployed on Vercel
          </span>
        </div>
      );

    case 'madmaxx-profile':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(150deg,#161108_0%,#2B1D0E_60%,#0E0C0A_100%)] p-5 md:p-[2vw] flex flex-col justify-between overflow-hidden">
          <span className="text-[10px] md:text-[max(10px,0.78vw)] font-semibold uppercase tracking-[0.14em] text-amber-300/85">
            About the Build
          </span>
          <div>
            <h4 className="m-0 font-black uppercase text-white leading-[0.96] text-[clamp(22px,5.8vw,32px)] md:text-[max(20px,2.2vw)]">
              AI &amp; ML Student
              <br />
              Web Experience
            </h4>
            <p className="mt-3 m-0 text-[11px] md:text-[max(11px,0.88vw)] text-[#D7E2EA]/72 leading-[1.48] max-w-[30ch]">
              Personal site exploring AI, machine learning, and software development step by step at SRM University, Ramapuram.
            </p>
          </div>
        </div>
      );

    case 'madmaxx-horizon':
      return (
        <div className="relative w-full h-full bg-[linear-gradient(180deg,#4A2F10_0%,#B7791F_38%,#F6AD55_66%,#2D1A06_100%)] overflow-hidden">
          {/* Golden-hour sun */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[24%] w-[44%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,250,220,0.98)_0%,rgba(251,191,36,0.58)_45%,transparent_74%)]" />
          {/* Warm rolling hills matching video frame 00:06.000 vibe */}
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <path d="M0,330 Q200,250 420,310 T800,275 L800,500 L0,500 Z" fill="rgba(146,84,18,0.62)" />
            <path d="M0,375 Q240,305 490,365 T800,330 L800,500 L0,500 Z" fill="rgba(96,52,12,0.8)" />
            <path d="M0,425 Q260,380 560,425 T800,400 L800,500 L0,500 Z" fill="rgba(34,18,6,0.95)" />
          </svg>
          {/* Floating amber prism */}
          <div className="absolute left-[14%] top-[24%] w-[14%] aspect-square rotate-45 rounded-[14px] border border-amber-100/40 bg-amber-100/15 backdrop-blur-sm shadow-2xl" />
          <div className="absolute bottom-5 left-6 right-6 md:bottom-[2vw] md:left-[2.2vw] md:right-[2.2vw] flex items-center justify-between text-[10px] md:text-[max(10px,0.8vw)] uppercase tracking-[0.14em] text-amber-50/90 font-semibold">
            <span>madmaxx-s-wesite.vercel.app</span>
            <span>TypeScript · Vercel</span>
          </div>
        </div>
      );
  }
}
