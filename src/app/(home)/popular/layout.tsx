import BreadcrumbPageWrapper from "@/components/element/BreadcrumbPageWrapper";
import PantipLayout from "@/components/layout/PantipLayoutPage";
import { ChildrenProps } from "@/interface/children";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "หน้าแรก Pantip - Popular Topics",
  description: "Home page of Pantip : Popular topics",
};
export default function PopularTopicsLayout({ children }: ChildrenProps) {
  return (
    <PantipLayout>
       {children}
    </PantipLayout>
  );
}
