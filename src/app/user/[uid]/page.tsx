"use client";
import ProfileCard from "@/components/card/ProfileCard";
import Loading from "@/components/common/Loading";
import ThreadFilterListTab from "@/components/element/ThreadFilterListTab";
import { useProfileQuery } from "@/lib/query";
import { useParams } from "next/navigation";

function UserProfilePage() {
  const { uid } = useParams<{ uid: string }>();
  const { data, isLoading, error } = useProfileQuery(uid);
    if(isLoading)  return <Loading/>
  if (error) return <div>Error loading user profile</div>;
  return (
    <>
      <ProfileCard user={data} />
      <ThreadFilterListTab uid={uid} />

      
    </>
  );
}
export default UserProfilePage;
