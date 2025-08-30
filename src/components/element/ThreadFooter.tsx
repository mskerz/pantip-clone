"use client";

import Image from "next/image";
import { Button } from "../ui/button";
import { HeartPlusIcon, Smile as EmotionIcon } from "lucide-react";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { timeAgo } from "@/utils/time";

interface ThreadFooterProps {
  type?: "thread" | "comment";
  actions: {
    likeScore: number;
    emotionScore: number;
  };
  thread: {
    author: {
      profileUrl?: string;
      imageUrl: string;
      name: string;
      timestamp: string;
    };
  };
}

function ThreadFooter({ type = "thread", actions, thread }: ThreadFooterProps) {
  return (
    <>
      <div aria-label={`Type ${type}`} className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <span>
            <HeartPlusIcon />
          </span>{" "}
          {actions?.likeScore}
        </Button>
        <Button variant="outline" size="sm">
          <span>
            <EmotionIcon />
          </span>{" "}
          {actions?.emotionScore}
        </Button>
      </div>
      <div className="h-7">

        <Separator orientation="vertical" />
       
      </div>
      <div className="flex items-center gap-2">
        <Link
          href={ `/user/${thread.author.profileUrl}` }
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2"
        >
          <Image
            src={thread.author.imageUrl || "/default-avatar.png"}
            alt={thread.author.name || "User Avatar"}
            width={32}
            height={32}
            className="rounded-sm"
          />
        </Link>
        <div className="flex flex-col">
          <p className="text-sm text-muted-foreground">
            {thread.author.name || ""}
          </p>
          <p className="text-sm text-muted-foreground">
            {timeAgo(thread.author.timestamp) || "No timestamp available"}
          </p>
        </div>
      </div>
    </>
  );
}
export default ThreadFooter;
