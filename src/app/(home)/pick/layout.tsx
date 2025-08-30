import BreadcrumbPageWrapper from "@/components/element/BreadcrumbPageWrapper";
import PantipLayout from "@/components/layout/PantipLayoutPage";
import { ChildrenProps } from "@/interface/children";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "หน้าแรก Pantip -  Best Pick!",
  description: "Home page of Pantip : Best pick topics",
};
export default function BestPickTopicsLayout({ children }: ChildrenProps) {
  return (
    <PantipLayout>
       {children}
    </PantipLayout>
  );
}
