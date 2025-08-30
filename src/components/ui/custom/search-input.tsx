"use client";

import { Search } from "lucide-react";
import { Button } from "../button";
import { Input } from "../input";

function SearchInput() {
  return (
    <div className="relative w-80 ">
      <Input
        id="search"
        placeholder="ค้นหาบน Pantip"
        className="pr-10 h-8 bg-gray-200 text-white rounded-full placeholder-gray-300"
      />
      <Button
        variant="ghost"
        className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-full  "
      >
        <Search size={12} />
      </Button>
    </div>
  );
}
export default SearchInput;
