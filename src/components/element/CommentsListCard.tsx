

"use client";

import CommentCard from "../card/CommentCard";
import { Comment } from "@/interface/pantip";

interface CommentsListCardProps {
  comments: Comment[];
}
function CommentsListCard({ comments }: CommentsListCardProps) {
  return (
    <div className="mt-4 space-y-4">
      {comments.map((comment) => (
        <CommentCard key={comment.id} comment={comment} />
      ))}
    </div>
  )
}
 
export default CommentsListCard