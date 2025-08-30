"use client";
import { ChildrenProps } from "@/interface/children";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "./Navbar";
import ReactQueryProvider from "@/components/providers/ReactQueryProvider";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import usePath from "@/hooks/usePath";
import { useSidebarStore } from "@/store/sidebarStore";

interface AppLayoutProps {
  children: React.ReactNode;
  
}

export default function AppLayout({ children   }: AppLayoutProps  ) {
  const { isRelatedPath} =  usePath();
  const { isOpen } = useSidebarStore();
  return (
    <>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <ReactQueryProvider>
          <SidebarProvider defaultOpen={ isOpen }  >
            <main className=" text-foreground flex min-h-screen w-full">
              {/* // Sidebar */}
              {isRelatedPath && <AppSidebar />}
              <div className="flex-1">
                <Navbar />
                {children}
              </div>
            </main>
          </SidebarProvider>
        </ReactQueryProvider>
      </ThemeProvider>
    </>
  );
}
