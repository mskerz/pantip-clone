import BreadcrumbPageWrapper from "@/components/element/BreadcrumbPageWrapper";
import PantipLayout from "@/components/layout/PantipLayoutPage";
import { ChildrenProps } from "@/interface/children";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "หน้าแรก Pantip - Tags",
  description: "Home page of Pantip : Tags",
};

export default function TagsPageLayout({ children }: ChildrenProps) {
  return (
    <PantipLayout>
        {children}
    </PantipLayout>
  );
}
