import Image from "next/image";
import dostLogo from "@/assets/images/dost.png";

type SidebarHeaderProps = {
  expanded: boolean;
};

export function SidebarHeader({ expanded }: SidebarHeaderProps) {
  return (
    <div
      className={`flex items-center py-4 transition-[padding,gap,margin] duration-300 ease-in-out ${
        expanded ? "gap-3 px-3 mb-0" : "justify-center px-0 gap-0 mb-6"
      }`}
    >
      <div className="w-10 h-10 shrink-0 relative">
        <Image
          src={dostLogo}
          alt="DOST VI Logo"
          width={40}
          height={40}
          className="object-contain"
          priority
        />
      </div>

      <div
        className={`leading-tight transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap ${
          expanded ? "opacity-100 max-w-[200px]" : "opacity-0 max-w-0"
        }`}
      >
        <div className="font-semibold text-gray-800">DOST VI</div>
        <div className="text-xs text-gray-500">Decision Support System</div>
      </div>
    </div>
  );
}
