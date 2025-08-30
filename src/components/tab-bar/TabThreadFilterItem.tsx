"use client";

import { ThreadFilter } from "@/interface/thread-filter";
import { TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";

interface TabThreadFilterItemProps {
  filter: ThreadFilter;
  
}


function TabThreadFilterItem({ filter }: TabThreadFilterItemProps) {
  return (
    <TabsTrigger value={filter.link} asChild>
       <Button variant="outline" className="rounded-md p-4  text-sm  border-2 data-[state=active]:border-yellow-500 dark:data-[state=active]:border-yellow-500">
         {filter.name}
       </Button>
    </TabsTrigger>
  )
}
export default TabThreadFilterItem