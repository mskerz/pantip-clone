import { ChildrenProps } from "@/interface/children"
import { getTitlePage } from "@/lib/pantip/thread";
import { Metadata, ResolvingMetadata } from "next";

 type Props = {
   params: Promise<{ threadId: string }>
 }
export async function generateMetadata( {params}: Props):Promise<Metadata>  {
 const { threadId } = await params;
  const title = await getTitlePage(threadId);
  return {
    title: `${title}`,
    description: `Discussion thread ${title} on My Forum`,
  };
}

function ThreadLayout({ children }: ChildrenProps) {
  return (
    <div className="flex flex-col min-h-screen ">
      {/* Main content area */}
         <main className="flex-1 p-4 mt-8">
              <div className="w-full max-w-3xl mx-auto my-8 px-4 mt-8" >
                {children}
              </div> 
            </main>
    </div>
  )
}

export default ThreadLayout
