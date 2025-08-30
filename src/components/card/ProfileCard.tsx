"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit3Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "../ui/separator";
import { Profile } from "@/interface/profile";

interface ProfileCardProps {
    user?: Profile 
}
function ProfileCard({ user  }: ProfileCardProps) {
    
    if (!user) return <div>User not found</div>;
  return (
    <Card className="max-w-3xl mx-auto">
      {/* Header */}
      <CardHeader className="bg-gray-100 dark:bg-gray-800 border-b rounded-t-xl">
        <CardTitle className="flex items-center justify-between py-2 px-4">
          <p className="font-semibold text-md">{user.name  }</p>
          <Button className="h-7 flex items-center gap-2 text-sm">
            <Edit3Icon size={12} />
            <span>แก้ไข</span>
          </Button>
        </CardTitle>
      </CardHeader>

      {/* Content */}
      <CardContent className="flex flex-col md:flex-row items-start justify-between gap-4 px-4 py-3">
        {/* Avatar & Links */}
        <div className="flex flex-col sm:flex-row items-start   gap-4 w-full md:w-auto">
          <Image
            src= {user.avatar}
            alt="Avatar"
            className="w-32 h-32 border-4 border-gray-300 rounded-md"
            priority
            width={128}
            height={128}
          />

          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <Link
              href="https://pantip.com/connect/archive_bookmark"
              target="_blank"
              className="text-sm text-blue-600 hover:underline flex items-center gap-2"
            >
              <span className="icon-mini-status icon-mini-bookmark"></span>
              Personal Bookmark
            </Link>
            <Link
              href="https://pantip.com/connect/request/bloggang"
              target="_blank"
              className="text-sm text-blue-600 hover:underline flex items-center gap-2"
            >
              <span className="icon-memberbadge-mini icon-memberbadge-bloggang"></span>
              ตั้งชื่อ Blog ของคุณ
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-col space-y-2 w-full md:w-auto mt-4 md:mt-0">
     
          <div className="flex items-center justify-between gap-6">
            <p className="text-gray-500 text-sm">ผู้ติดตาม</p>
            <p className="font-semibold text-xs">{user.followers}</p>
          </div>
          <div className="flex items-center justify-between gap-6">
            <p className="text-gray-500 text-sm">กำลังติดตาม</p>
            <p className="font-semibold text-xs">   {user.following}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProfileCard;
