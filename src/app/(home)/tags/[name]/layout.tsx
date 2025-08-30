import { ChildrenProps } from "@/interface/children";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: { name: string } }): Promise<Metadata> {
    const decodedName = decodeURIComponent(params.name);
    return {
        title: `${decodedName} - Pantip`,
        description:  `Explore articles tagged with ${decodedName} on Pantip`
    };
}
function TagPageLayout({ children }: ChildrenProps) {
  return (
    <div className="flex flex-col min-h-screen ">
       {children}
    </div>
  );
}
export default TagPageLayout;
