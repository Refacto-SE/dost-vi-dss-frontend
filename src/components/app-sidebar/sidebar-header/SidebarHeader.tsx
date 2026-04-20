import Image from "next/image";

type SidebarHeaderProps = {
  expanded: boolean;
};

export function SidebarHeader({ expanded }: SidebarHeaderProps) {
  return (
    <div className="flex items-center gap-3 px-3 h-[56px] mt-1 shrink-0">
      <div className="w-11 h-11 shrink-0 relative flex items-center justify-center">
        <Image
          src="/DSS_LOGO.svg"
          alt="DOST VI DSS Logo"
          width={44}
          height={44}
          className="object-contain"
          priority
        />
      </div>

      <div
        className={`flex flex-col justify-center transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap ${
          expanded ? "opacity-100 max-w-[200px]" : "opacity-0 max-w-0"
        }`}
      >
        <div className="font-extrabold tracking-tight text-slate-900 text-[0.9rem] leading-none">
          DOST VI
        </div>
        <div className="font-black tracking-tight text-[#1e40af] text-[1.15rem] leading-none mt-[2px]">
          DSS
        </div>
        <div className="text-[0.45rem] font-bold text-slate-800 tracking-widest mt-[3px] uppercase leading-none">
          Decision Support System
        </div>
      </div>
    </div>
  );
}
