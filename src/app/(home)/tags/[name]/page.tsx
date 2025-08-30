"use client";

import Loading from "@/components/common/Loading";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetTagQuery } from "@/lib/query/tag";
import { useParams } from "next/navigation";

const TagPage = () => {
  const { name } = useParams<{ name: string }>();
  const decodedName = decodeURIComponent(name);

  // const { data, isLoading, error } = useGetTagQuery(decodedName);

  // if (isLoading) return <Loading />;
  // if (error) return <div>Error loading user profile</div>;
  return (
    <>
      <Card title={decodedName}>
        <CardHeader className=" rounded-t-md px-4 py-5 mb-8">
          <CardTitle>{decodedName}</CardTitle>

          {/* <CardDescription>
            <span>{data?.total_thread.toLocaleString("en-US")} กระทู้</span>
            <span>, {data?.followers}  ผู้ติดตาม</span>
          </CardDescription> */}
        </CardHeader>
      </Card>
    </>
  );
};
export default TagPage;
