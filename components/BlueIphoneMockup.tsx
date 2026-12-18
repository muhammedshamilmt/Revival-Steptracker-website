import type { ReactNode } from "react";

interface BlueIphoneMockupProps {
  children: ReactNode;
  className?: string;
}

export function BlueIphoneMockup({
  children,
  className = "",
}: BlueIphoneMockupProps) {
  return (
    <div className={`relative aspect-[430/880] ${className}`}>
      {/* Left Side Buttons: Action, Volume Up, Volume Down */}
      <span
        aria-hidden="true"
        className="iphone-blue-btn-l absolute top-[17%] -left-[3px] h-[3.9%] w-[3.5px] rounded-[2px]"
      />
      <span
        aria-hidden="true"
        className="iphone-blue-btn-l absolute top-[24.4%] -left-[3px] h-[7%] w-[3.5px] rounded-[2px]"
      />
      <span
        aria-hidden="true"
        className="iphone-blue-btn-l absolute top-[33.2%] -left-[3px] h-[7%] w-[3.5px] rounded-[2px]"
      />

      {/* Right Side Buttons: Power & Camera Control */}
      <span
        aria-hidden="true"
        className="iphone-blue-btn-r absolute top-[29.5%] -right-[3px] h-[11.1%] w-[3.5px] rounded-[2px]"
      />
      <span
        aria-hidden="true"
        className="iphone-blue-btn-r absolute top-[63.6%] -right-[2.5px] h-[8%] w-[3px] rounded-[2px]"
      />

      {/* Blue Titanium Outer Frame */}
      <div className="iphone-blue-frame absolute inset-0 rounded-[44px]">
        {/* Antenna Bands */}
        <span
          aria-hidden="true"
          className="absolute top-[10.5%] left-0 h-[3.5px] w-[5px] rounded-r-[2px] bg-[#141824]/60"
        />
        <span
          aria-hidden="true"
          className="absolute top-[10.5%] right-0 h-[3.5px] w-[5px] rounded-l-[2px] bg-[#141824]/60"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[10.5%] left-0 h-[3.5px] w-[5px] rounded-r-[2px] bg-[#141824]/60"
        />
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-[10.5%] h-[3.5px] w-[5px] rounded-l-[2px] bg-[#141824]/60"
        />
      </div>

      {/* Black Inner Bezel */}
      <div className="absolute inset-[5px] rounded-[39px] bg-[#050505] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />

      {/* Screen Container + Dynamic Island + Glass Sheen */}
      <div className="iphone-screen-glass absolute inset-[9px] overflow-hidden rounded-[35px] bg-[#050711]">
        {/* Dynamic Island */}
        <span
          aria-hidden="true"
          className="absolute top-[9px] left-1/2 z-10 h-[18px] w-[68px] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
        />
        <div className="relative h-full w-full">{children}</div>
      </div>
    </div>
  );
}
