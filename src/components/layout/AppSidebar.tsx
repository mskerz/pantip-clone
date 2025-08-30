import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { items, footerItems } from "@/constants/sidebar";
import { Button } from "@/components/ui/button";
import {
  PanelLeftOpen as SidebarOpen,
  PanelRightClose as SidebarClose,
} from "lucide-react";
import { cn } from "@/lib/utils";
export default function AppSidebar() {
  const pathname = usePathname();
  const { open, toggleSidebar } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem className={cn("flex items-center justify-between ", !open && "justify-center")}>
                {open && <span>Pantip</span>}
                <Button variant={"ghost"} onClick={toggleSidebar}>
                  {open ? <SidebarClose /> : <SidebarOpen />}
                </Button>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = item.url === pathname;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={isActive} asChild>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      {open && (
        <SidebarFooter>
          <div className="flex items-center gap-2 justify-between ">
            <p className="text-left">ติดตาม</p>
            <div className="flex items-center gap-2">
              {footerItems.map((item) => (
                <Link
                  key={item.link}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <item.icon />
                </Link>
              ))}
            </div>
          </div>
        </SidebarFooter>
      )}
    </Sidebar>
  );
}
