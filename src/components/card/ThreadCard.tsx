"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PostMetadata, ThreadPostAction } from "@/interface/pantip";
import { Button } from "../ui/button";
import ThreadBody from "../element/ThreadBody";
import { HeartPlusIcon, Smile as EmotionIcon } from "lucide-react";
import { Separator } from "../ui/separator";
import Image from "next/image";
import Link from "next/link";
import ThreadFooter from "../element/ThreadFooter";

interface ThreadCardProps {
  thread_post: PostMetadata | undefined;
  actions?: ThreadPostAction | undefined;
}

function ThreadCard({ thread_post, actions }: ThreadCardProps) {
  if (!thread_post) return <div>No thread data</div>;

  return (
    <Card  >
      <CardHeader className="py-4">
        <CardTitle className="text-lg sm:text-xl md:text-2xl">
          {thread_post.title}
        </CardTitle>
        <CardDescription className="flex flex-wrap gap-2 mt-2">
          {thread_post.tags.map((tag) => (
            <Button
              key={tag}
              size="sm"
              className="text-xs sm:text-sm md:text-base"
            >
              {tag}
            </Button>
          ))}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ThreadBody body={thread_post.body} />
      </CardContent>

      <CardFooter className="flex justify-start items-center gap-4">
        <ThreadFooter
        type="thread"
        actions={{
            likeScore: actions?.likeScore || 0,
            emotionScore: actions?.emotionScore || 0,
        }} thread={{
            author: {
              profileUrl: thread_post.author.profileUrl!,
              imageUrl: thread_post.author.imageUrl!,
              name: thread_post.author.name!,
              timestamp: thread_post.author.timestamp!,
            }
        }} />
      </CardFooter>
    </Card>
  );
}

export default ThreadCard;
