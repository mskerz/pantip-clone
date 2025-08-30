import BreadcrumbPageWrapper from "@/components/element/BreadcrumbPageWrapper"
import PantipLayout from "@/components/layout/PantipLayoutPage"
import { ChildrenProps } from "@/interface/children"
import { Metadata } from "next"

export const metadata : Metadata = {
    title: "หน้าแรก Pantip - Explore", 
    description: "Home page of Pantip : Explore the topics"
}

function ExplorePageLayout({ children }: ChildrenProps) {
  return (
    <PantipLayout>
       {children}
    </PantipLayout>
  )
}
export default ExplorePageLayout