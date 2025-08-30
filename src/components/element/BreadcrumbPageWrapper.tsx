// BreadcrumbPageWrapper.tsx
"use client";
import { useEffect, ReactNode } from "react";
import { useBreadcrumbStore } from "@/store/breadcrumbStore";  

interface BreadcrumbPageWrapperProps {
  label?: string ;
  link?: string;
  children: ReactNode;
}

export default function BreadcrumbPageWrapper({ label, link, children }: BreadcrumbPageWrapperProps) {
  const { pushBreadcrumb } = useBreadcrumbStore();
  
  useEffect(() => {
    if (label && link) {
      pushBreadcrumb({ label, link });
    }
  }, []);

  return <>{children}</>;
}
