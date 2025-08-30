// components/breadcrumb/BreadcrumbAuto.tsx
"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useBreadcrumbStore } from "@/store/breadcrumbStore";

const labelMap: Record<string, { label: string; link: string }> = {
  tags: { label: "Tags", link: "/tags" },
  popular: { label: "กระทู้ยอดนิยม", link: "/popular" },
  explore: { label: "สำรวจกระทู้", link: "/explore" },
  pick: { label: "กระทู้แนะนำ", link: "/pick" },
  home: { label: "หน้าแรก", link: "/" },
};
export default function BreadcrumbAuto() {
  const pathname = usePathname();
  const { pushBreadcrumb, resetBreadcrumbs } = useBreadcrumbStore();

  useEffect(() => {
    resetBreadcrumbs();
    if (!pathname) return;

    const segments = pathname.split("/").filter(Boolean); // ["tags", "หมา"]

    segments.forEach((seg, index) => {
      const decodedSeg = decodeURIComponent(seg); // decode segment

      if (labelMap[seg]) {
        pushBreadcrumb(labelMap[seg]);
      } else {
        // dynamic segments + link ต่อท้าย
        const link = `/${segments.slice(0, index + 1).join("/")}`; //  "/tags/หมา
        pushBreadcrumb({ label: decodedSeg, link });
      }
    });
  }, [pathname, pushBreadcrumb, resetBreadcrumbs]);

  return null;
}
