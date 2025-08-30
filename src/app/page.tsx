import BreadcrumbWithSeparator from "@/components/breadcrumb/BreadcrumbWithSeparator";
import PantipBanner from "@/components/element/PantipBanner";
import PantipLayout from "@/components/layout/PantipLayoutPage";
import Image from "next/image";

const threads = [
  {
    id: 1,
    title: "มนุษย์เงินเดือน vs ฟรีแลนซ์ อันไหนดีกว่ากัน?",
    author: "user123",
    date: "23 ส.ค. 2025",
    comments: 12,
  },
  {
    id: 2,
    title: "ใครเคยลองกินอาหารเสริม X บ้างครับ?",
    author: "healthguru",
    date: "22 ส.ค. 2025",
    comments: 8,
  },
  {
    id: 3,
    title: "แนะนำหนัง/ซีรีส์สนุก ๆ ช่วงหยุดยาว",
    author: "moviebuff",
    date: "21 ส.ค. 2025",
    comments: 20,
  },
];

export default function Home() {
  return (
    <PantipLayout>
      <ul className="space-y-4">
        {threads.map((thread) => (
          <li
            key={thread.id}
            className="p-4 border rounded hover:shadow transition-shadow duration-200"
          >
            <h2 className="text-lg font-semibold">{thread.title}</h2>
            <div className="text-sm text-gray-500 mt-1 flex justify-between">
              <span>โดย {thread.author}</span>
              <span>{thread.date}</span>
              <span>💬 {thread.comments}</span>
            </div>
          </li>
        ))}
      </ul>
    </PantipLayout>
  );
}
