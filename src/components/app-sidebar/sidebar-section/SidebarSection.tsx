import { usePathname } from "next/navigation";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { SidebarItem } from "@/components/app-sidebar/sidebar-item";
import {
  SidebarItemConfig,
  getSidebarHref,
} from "@/components/app-sidebar/config/sidebar.config";

type SidebarSectionProps = {
  title: string;
  items: SidebarItemConfig[];
  expanded: boolean;
};

export function SidebarSection({
  title,
  items,
  expanded,
}: SidebarSectionProps) {
  const pathname = usePathname();
  const collapsed = !expanded;

  return (
    <SidebarGroup className="px-4 pt-6">
      <SidebarGroupLabel
        className={`text-gray-500 font-medium uppercase text-xs px-2 py-2 transition-all duration-300 overflow-hidden whitespace-nowrap ${
          expanded ? "opacity-100 max-h-8" : "opacity-0 max-h-0 py-0"
        }`}
      >
        {title}
      </SidebarGroupLabel>

      <SidebarMenu>
        {items.map((item) => {
          const href = getSidebarHref(item.key);
          return (
            <SidebarItem
              key={item.key}
              label={item.label}
              href={href}
              icon={item.icon}
              isActive={pathname === href}
              collapsed={collapsed}
            />
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
