"use client";

import { ChildrenProps } from "@/interface/children";
import PantipBanner from "../element/PantipBanner";
import { useEffect, useState } from "react";
import BreadcrumbWithSeparator from "../breadcrumb/BreadcrumbWithSeparator";
import BreadcrumbAuto from "../breadcrumb";
import usePath from "@/hooks/usePath";

 

 
function PantipLayout({ children }: ChildrenProps) {
   const { isRelatedPath } = usePath();
  return (
    <div className="mx-auto">
      {/* Banner */}
      {isRelatedPath && <PantipBanner />}

      {/* Auto breadcrumb */}
      <BreadcrumbAuto />

      {/* Breadcrumb */}
      <BreadcrumbWithSeparator   />

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4">{children}</div>
    </div>
  );
}
export default PantipLayout;
