import { ChildrenProps } from "@/interface/children";
import { getNameUser } from "@/lib/pantip/profile";
import { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ uid: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uid } = await params;
  const username = await getNameUser(uid);
  return {
    title: `หน้าของ ${username}`,
    description: `Profile page of ${username} on My Forum`,
  };
}
function UserProfileLayout({ children }: ChildrenProps) {
  return (
    <div className="flex flex-col min-h-screen ">
      {/* Main content area */}
      <main className="flex-1 p-4 mt-8">
        <div className="w-full max-w-3xl mx-auto my-8 px-4 mt-8 justify-center items-center" >
          {children}
        </div> 
      </main>
    </div>
  );
}
export default UserProfileLayout;

