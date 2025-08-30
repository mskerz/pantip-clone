// ClientLayoutWrapper.tsx
"use client";
import { useSidebarStore } from "@/store/sidebarStore";
import dynamic from "next/dynamic";
import { ReactNode, useEffect } from "react";

interface Props {
  children: ReactNode;
  sidebarDefaultOpen?: boolean;
}

const ClientLayout = dynamic(() => import("@/components/layout/ClientLayout"), {
  ssr: false, // ถ้าเป็น client-only component
});

const AppLayout = dynamic(() => import("@/components/layout/AppLayout"), {
  ssr: false, // ถ้าเป็น client-only component
});

export default function ClientLayoutWrapper({
  children,
  sidebarDefaultOpen = false,
}: Props) {
  const setOpen = useSidebarStore((state) => state.setOpen);
  useEffect(() => {
    // init store from prop once on mount
    setOpen(sidebarDefaultOpen);
  }, [sidebarDefaultOpen, setOpen]);

  return (
    <ClientLayout>
      <AppLayout  >{children}</AppLayout>
    </ClientLayout>
  );
}
