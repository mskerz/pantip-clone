"use client";
import CommentsListCard from '@/components/element/CommentsListCard';
import ThreadCard from '@/components/card/ThreadCard';
import { useThreadDetailQuery } from '@/lib/query';
import { MessagesSquare as CommentsIcon } from 'lucide-react';
import { useParams } from 'next/navigation'
import Loading from '@/components/common/Loading';
   
function ThreadTopicPage() {
    const  {threadId} = useParams<{ threadId: string }>();


      const { data, isLoading, error } = useThreadDetailQuery(threadId);
      console.log(data);

    if(isLoading)  return <Loading/>
    if(error) return <div>Error: {error.message}</div>
  return (
    <div className='w-full max-w-3xl mx-auto my-8 px-4'>
        <ThreadCard thread_post={data?.post} actions={data?.actions} />
        <div className='flex items-center gap-4 mt-8 mb-4 ms-1'>
            <CommentsIcon />
            <p className='text-sm font-medium'>{data?.totalComment || 0} Comments</p>
        </div>

        <CommentsListCard comments={data?.comments!} />
    </div>
  )
}
export default ThreadTopicPage