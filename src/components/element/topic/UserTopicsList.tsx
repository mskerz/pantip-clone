"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUserTopicThreadQuery } from "@/lib/query";
import { timeAgo } from "@/utils/time";
import Link from "next/link";
import { FaComment as CommentIcon } from "react-icons/fa";

interface UserTopicsListProps {
  uid: string;
}

function UserTopicsList({ uid }: UserTopicsListProps) {
  const { data, isLoading } = useUserTopicThreadQuery(uid);
  if (isLoading)
    return (
      <div className="text-center py-6 text-muted-foreground">
        Loading...
      </div>
    );
  if (!data)
    return (
      <div className="text-center py-6 text-muted-foreground">
        No topics found
      </div>
    );

  return (
    <div className="flex flex-col gap-4">
      {data?.map((topic) => (
        <Card
          key={topic.threadId}
          data-threadid={topic.threadId}
          className="rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-border "
        >
          <CardHeader className="py-4">
            <CardTitle className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
              <Link
                href={`/${topic.threadId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {topic.title}
              </Link>
            </CardTitle>

            <CardDescription className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {topic.author?.name}
              </span>
              <span>•</span>
              <span className="underline decoration-dotted">
                {timeAgo(topic.timestamp)}
              </span>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <CommentIcon
                  size={14}
                  className="text-muted-foreground scale-x-[-1]"
                />
                <span>{topic.totalComment}</span>
              </div>
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-wrap gap-2 pb-4">
            {topic.tags?.map((tag, index) => (
              <Link
                key={index}
                href={`/tags/${tag}`}
                className="text-xs font-medium px-3 py-1 rounded-full bg-accent text-accent-foreground hover:text-amber-300 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserTopicsList;
