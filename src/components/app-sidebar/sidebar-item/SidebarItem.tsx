import Link from "next/link";
import { SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";

type SidebarItemProps = {
  label: string;
  href: string;
  icon: React.ElementType;
  isActive: boolean;
  collapsed: boolean;
};

export function SidebarItem({
  label,
  href,
  icon: Icon,
  isActive,
  collapsed,
}: SidebarItemProps) {
  return (
    <SidebarMenuItem className={collapsed ? "flex justify-center" : ""}>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        className={`data-[active=true]:bg-blue-50 data-[active=true]:text-blue-700 hover:bg-blue-50 ${
          collapsed ? "justify-center px-0 mx-auto" : ""
        }`}
      >
        <Link
          href={href}
          className={`group flex items-center transition-[gap] duration-300 ease-in-out ${
            collapsed ? "justify-center gap-0" : "gap-3 w-full"
          }`}
        >
          <Icon
            className={`h-5 w-5 shrink-0 ${isActive ? "text-blue-700" : "text-gray-700"}`}
          />
          <span
            className={`transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap font-medium ${
              collapsed ? "opacity-0 max-w-0" : "opacity-100 max-w-[180px]"
            } ${isActive ? "text-blue-700" : "text-gray-800"}`}
          >
            {label}
          </span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
