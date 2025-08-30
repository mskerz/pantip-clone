"use client";
import { Comment } from "@/interface/pantip";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import ThreadFooter from "../element/ThreadFooter";

interface CommentCardProps {
  comment: Comment;
}
function CommentCard({ comment }: CommentCardProps) {
  return (
    <Card>
      <CardHeader className="pt-4">
        <CardTitle className="text-sm"> {comment.comment_number_str}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 py-0">
        <p>{comment.content}</p>
      </CardContent>
      <CardFooter className="flex justify-start items-center gap-4">
        <ThreadFooter
          type="comment"
          actions={{
            likeScore: comment.likeScore || 0,
            emotionScore: 0,
          }}
          thread={{
            author: {
              profileUrl: comment.comment_user.id!,
              imageUrl: comment.comment_user.avatar!,
              name: comment.comment_user.name!,
              timestamp: comment.timestamp!,
            },
          }}
        />
      </CardFooter>
    </Card>
  );
}
export default CommentCard;
