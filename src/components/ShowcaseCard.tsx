export type ShowcaseVariant =
  | 'cybershield'
  | 'websitex'
  | 'madmaxx'
  | 'cwebsite'
  | 'mark15'
  | 'aiml'
  | 'simlab'
  | 'maxx';

export interface ShowcaseItem {
  id: string;
  variant: ShowcaseVariant;
  repoUrl: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  tag: string;
}

/**
 * Crisp coded website-preview tiles matching the 2 scrolling rows in the reference video.
 * Zero personal photos, zero empty boxes — showcases Mathivanan's actual GitHub repos.
 */
export function ShowcaseCard({ item }: { item: ShowcaseItem }) {
  const isLight = item.variant === 'madmaxx' || item.variant === 'aiml';

  return (
    <a
      href={item.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${item.title} on GitHub`}
      className="group relative block shrink-0 w-[270px] h-[173px] md:w-[34.035vw] md:h-[21.875vw] rounded-[16px] md:rounded-[1.495vw] overflow-hidden no-underline transition-transform duration-300 hover:scale-[1.015] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D7E2EA]"
    >
      {/* Background artwork layer per variant */}
      {item.variant === 'cybershield' && (
        <div className="absolute inset-0 bg-[#070B18]">
          <div className="absolute -right-[10%] -top-[20%] w-[75%] h-[110%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.34)_0%,rgba(118,33,176,0.22)_45%,transparent_72%)]" />
          <div className="absolute inset-0 opacity-25 bg-[linear-gradient(to_right,rgba(148,163,184,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.25)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute right-[10%] top-[24%] w-[6px] h-[6px] rounded-full bg-cyan-300 shadow-[0_0_16px_4px_rgba(34,211,238,0.75)]" />
          <div className="absolute right-[24%] top-[52%] w-[5px] h-[5px] rounded-full bg-fuchsia-400 shadow-[0_0_14px_4px_rgba(232,121,249,0.7)]" />
          <div className="absolute right-[16%] bottom-[22%] w-[5px] h-[5px] rounded-full bg-sky-300 shadow-[0_0_14px_3px_rgba(125,211,252,0.65)]" />
        </div>
      )}

      {item.variant === 'websitex' && (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0B0814_0%,#2A1648_52%,#5E2B7A_100%)]">
          <div className="absolute -bottom-[30%] left-[20%] w-[85%] h-[85%] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.38)_0%,rgba(139,92,246,0.18)_48%,transparent_72%)]" />
          <div className="absolute top-[16%] right-[12%] w-[26%] aspect-square rounded-full border border-white/15 bg-white/5 backdrop-blur-sm" />
        </div>
      )}

      {item.variant === 'madmaxx' && (
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#F7F9FB_0%,#E4ECF2_100%)]">
          <div className="absolute -right-[8%] bottom-[-18%] w-[58%] h-[78%] rounded-t-[20px] bg-[linear-gradient(135deg,#12141A_0%,#282D3B_100%)] shadow-2xl border border-black/10 p-3 md:p-[1vw] flex flex-col gap-1.5">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/15" />
            </div>
            <div className="h-2 w-2/3 rounded bg-white/25 mt-2" />
            <div className="h-1.5 w-1/2 rounded bg-white/15" />
            <div className="mt-auto grid grid-cols-2 gap-1.5 h-[42%]">
              <div className="rounded bg-gradient-to-br from-fuchsia-500/45 to-violet-600/40" />
              <div className="rounded bg-gradient-to-br from-sky-400/40 to-indigo-500/35" />
            </div>
          </div>
        </div>
      )}

      {item.variant === 'cwebsite' && (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#070709_0%,#111827_55%,#042F2E_100%)]">
          <div className="absolute right-[-6%] top-[10%] w-[55%] h-[90%] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.28)_0%,rgba(15,23,42,0)_70%)]" />
          <div className="absolute bottom-[14%] right-[8%] w-[38%] h-[3px] bg-gradient-to-r from-emerald-400/80 to-transparent" />
        </div>
      )}

      {item.variant === 'mark15' && (
        <div className="absolute inset-0 bg-[linear-gradient(140deg,#061116_0%,#0B2830_55%,#0A1922_100%)]">
          <div className="absolute right-[10%] top-[14%] w-[16%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(253,230,138,0.85)_0%,rgba(16,185,129,0.22)_58%,transparent_76%)] blur-[1px]" />
          <div className="absolute right-[26%] bottom-[16%] w-[11%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(254,240,138,0.75)_0%,rgba(45,212,191,0.18)_60%,transparent_78%)]" />
          <div className="absolute right-[6%] bottom-[26%] w-[9%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(186,230,253,0.75)_0%,rgba(56,189,248,0.15)_62%,transparent_78%)]" />
        </div>
      )}

      {item.variant === 'aiml' && (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#E8EEF4_100%)]">
          <div className="absolute -right-[10%] -top-[18%] w-[56%] h-[136%] rounded-full bg-[radial-gradient(circle,rgba(118,33,176,0.22)_0%,rgba(182,0,168,0.08)_46%,transparent_72%)]" />
          <div className="absolute right-[10%] top-[24%] w-[28%] h-[52%] rounded-[18px] border border-[#0C0C0C]/10 bg-white/75 backdrop-blur flex flex-col justify-between p-3">
            <div className="w-8 h-1 rounded-full bg-[#7621B0]/60" />
            <div className="space-y-1.5">
              <div className="h-2 rounded-full bg-[#0C0C0C]/80 w-full" />
              <div className="h-2 rounded-full bg-[#0C0C0C]/25 w-2/3" />
            </div>
          </div>
        </div>
      )}

      {item.variant === 'simlab' && (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#090514_0%,#1D0D36_55%,#3B0764_100%)]">
          <div className="absolute right-[8%] top-[18%] bottom-[18%] w-[36%] flex items-end gap-1.5">
            {[38, 62, 48, 86, 68, 94, 56].map((pct, i) => (
              <div
                key={i}
                style={{ height: `${pct}%` }}
                className="flex-1 rounded-t bg-gradient-to-t from-fuchsia-500/45 via-violet-400/60 to-cyan-300/80"
              />
            ))}
          </div>
        </div>
      )}

      {item.variant === 'maxx' && (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#120612_0%,#2C0B2C_48%,#6B2804_100%)]">
          <div className="absolute -right-[15%] -bottom-[25%] w-[70%] h-[95%] rounded-full bg-[radial-gradient(circle,rgba(190,76,0,0.45)_0%,rgba(182,0,168,0.22)_46%,transparent_72%)]" />
        </div>
      )}

      {/* Subtle top-edge specular sheen */}
      <div
        className={`absolute inset-0 border rounded-[16px] md:rounded-[1.495vw] pointer-events-none ${
          isLight ? 'border-[#0C0C0C]/10' : 'border-white/10'
        }`}
      />

      {/* Crisp typography content */}
      <div className="relative z-10 h-full w-full p-5 md:p-[1.9vw] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-[10px] md:text-[max(10px,0.78vw)] font-semibold uppercase tracking-[0.14em] ${
              isLight ? 'text-[#0C0C0C]/55' : 'text-[#D7E2EA]/65'
            }`}
          >
            {item.eyebrow}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[9px] md:text-[max(9px,0.66vw)] font-semibold uppercase tracking-[0.1em] border ${
              isLight
                ? 'border-[#0C0C0C]/15 text-[#0C0C0C]/75 bg-white/70'
                : 'border-white/20 text-[#D7E2EA]/85 bg-white/10'
            }`}
          >
            {item.tag}
          </span>
        </div>

        <div className="max-w-[68%]">
          <h3
            className={`m-0 font-black uppercase leading-[0.98] tracking-[-0.025em] text-[clamp(18px,5vw,26px)] md:text-[max(17px,1.95vw)] ${
              isLight ? 'text-[#0C0C0C]' : 'text-white'
            }`}
          >
            {item.title}
          </h3>
          <p
            className={`mt-1.5 md:mt-[0.55vw] m-0 font-normal leading-[1.35] text-[11px] md:text-[max(11px,0.88vw)] ${
              isLight ? 'text-[#0C0C0C]/65' : 'text-[#D7E2EA]/72'
            }`}
          >
            {item.subtitle}
          </p>
        </div>
      </div>
    </a>
  );
}
