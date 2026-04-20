import Link from "next/link";
import {
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { useUpload } from "@/contexts/upload.context";
import { toast } from "sonner";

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
  const { isUploading } = useUpload();
  const { isMobile, setOpenMobile } = useSidebar();

  const handleClick = (e: React.MouseEvent) => {
    if (isUploading) {
      e.preventDefault();
      toast.warning("Please wait for upload/evaluation to complete");
      return;
    }
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <SidebarMenuItem className="w-full">
      <SidebarMenuButton
        asChild
        isActive={isActive}
        disabled={isUploading}
        className={`
          w-full! h-8! p-0!
          group-data-[collapsible=icon]:w-full! group-data-[collapsible=icon]:h-8! group-data-[collapsible=icon]:p-0!
          group-data-[collapsible=icon]:bg-transparent! group-data-[collapsible=icon]:hover:bg-transparent!
          group-data-[collapsible=icon]:data-[active=true]:bg-transparent!
          ${collapsed ? "" : "rounded-md data-[active=true]:bg-blue-50 data-[active=true]:text-blue-700 hover:bg-blue-50/85"}
          ${isUploading ? "opacity-50 cursor-not-allowed" : ""}
        `}
      >
        <Link
          href={href}
          onClick={handleClick}
          className={`group/link grid w-full grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 pr-2 ${isUploading ? "pointer-events-none" : ""}`}
        >
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-md shrink-0 ${
              collapsed
                ? `group-hover/link:bg-blue-50/85 ${isActive ? "bg-blue-50" : ""}`
                : ""
            }`}
          >
            <Icon
              className={`h-5 w-5 ${isActive ? "text-blue-700" : "text-slate-700"}`}
            />
          </div>
          <span
            className={`transition-[opacity,max-width] duration-300 ease-in-out overflow-hidden whitespace-nowrap font-medium ${
              collapsed ? "opacity-0 max-w-0" : "opacity-100 max-w-[180px]"
            } ${isActive ? "text-blue-700" : "text-slate-800"}`}
          >
            {label}
          </span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
