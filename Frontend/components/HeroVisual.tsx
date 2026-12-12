import { Gear } from "./Gear";
import { Icon } from "./Icons";

/**
 * Decorative hero artwork: meshing gears, a glass "line status" panel and
 * two floating chips. The numbers are illustrative, not measured data.
 */
export function HeroVisual() {
  return (
    <div
      className="rise relative mx-auto aspect-square w-full max-w-[32rem]"
      style={{ animationDelay: "500ms" }}
      aria-hidden="true"
    >
      <div className="animate-morph absolute inset-[4%] bg-gradient-to-br from-white/20 via-white/5 to-transparent" />

      <Gear
        teeth={22}
        className="animate-gear absolute left-[6%] top-[4%] w-[64%] text-white/20"
      />
      <Gear
        teeth={14}
        className="animate-gear-rev absolute right-[0%] top-[40%] w-[40%] text-leaf"
      />
      <Gear
        teeth={9}
        className="animate-gear absolute left-[2%] top-[56%] w-[24%] text-white/50"
      />

      {/* floating chips */}
      <div className="animate-float absolute right-[2%] top-[6%] flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-float">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-leaf-light text-leaf-dark">
          <Icon name="bolt" className="h-4 w-4" />
        </span>
        VFD active
      </div>
      <div className="animate-float-delay absolute left-[-2%] top-[34%] flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-float">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky text-navy">
          <Icon name="cpu" className="h-4 w-4" />
        </span>
        PLC online
      </div>

      {/* glass status panel */}
      <div className="glass-strong animate-float absolute bottom-[3%] left-[10%] right-[4%] rounded-[1.75rem] p-5 text-white shadow-float">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ring absolute inset-0 rounded-full bg-leaf" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-leaf" />
            </span>
            Line 3 running
          </p>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white/80">
            Illustrative
          </span>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-white/80">
              <span>Machine uptime</span>
              <span className="font-semibold text-white">98%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/15">
              <div className="bar h-full w-[98%] rounded-full bg-gradient-to-r from-leaf to-[#9be15d]" />
            </div>
          </div>
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-white/80">
              <span>Energy use</span>
              <span className="font-semibold text-white">-32%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/15">
              <div className="bar h-full w-[68%] rounded-full bg-gradient-to-r from-sky to-white" />
            </div>
          </div>
        </div>

        <svg viewBox="0 0 200 40" className="mt-4 h-9 w-full" fill="none">
          <polyline
            className="spark"
            points="0,30 20,26 40,32 60,18 80,22 100,10 120,16 140,8 160,14 180,5 200,9"
            stroke="#64AA35"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
