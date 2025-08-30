"use client";
import {useState} from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThreadFilter } from "@/interface/thread-filter";
import TabThreadFilterItem from "../tab-bar/TabThreadFilterItem";
import UserTopicsList from "./topic/UserTopicsList";

interface ThreadFilterListButtonProps {
  uid: string;
}

const filters: ThreadFilter[]  = [
    {
        name: "กระทู้ที่ตั้ง",
        link: "#topics"
    },
    {
        name: "กระทู้ที่ตอบ",
        link: "#comments"
    },
    {
        name: "กระทู้โปรด",
        link: "#bookmarks"
    },
    {
        name: "กำลังติดตาม",
        link: "#following"
    },
    {
       name: "ผู้ติดตาม",
       link: "#follower"
    }
]
const ThreadFilterListTab = ({ uid }: ThreadFilterListButtonProps) => {
 
   


  return (
     <Tabs defaultValue="#topics" className="w-full my-2">
   <div className="bg-muted     py-2 rounded-lg shadow-md mb-4">
        <TabsList className="gap-2 mx-auto  ">
         {filters.map((filter) => (
           <TabThreadFilterItem key={filter.link} filter={filter} />
         ))}
       </TabsList>
   </div>

       <TabsContent value="#topics">
          <UserTopicsList uid={uid} />
       </TabsContent>
       <TabsContent value="#comments">
         <div>Content for Comments</div>
       </TabsContent>
       <TabsContent value="#bookmarks">
         <div>Content for Bookmarks</div>
       </TabsContent>
       <TabsContent value="#following">
         <div>Content for Following</div>
       </TabsContent>
       <TabsContent value="#follower">
         <div>Content for Follower</div>
       </TabsContent>
     </Tabs>
  );
};

export default ThreadFilterListTab;