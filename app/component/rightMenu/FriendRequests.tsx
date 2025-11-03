import Link from "next/link";
import Image from "next/image";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/client";
import FriendRequestList from "./FriendRequestList";

const FriendRequests = async () => {

  const {userId:currentUserId} = await auth();

  if(!currentUserId) return null;

  const followRequests = await prisma.followRequest.findMany({
    where:{
      receiverId: currentUserId,
    },
    include: {
      sender: true,
    }
  })

  if(followRequests.length === 0) return (<div className="p-4 bg-white rounded-lg shadow-lg text-sm">There're no Follow-Requests...</div>);

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg text-sm">
      {/*   TOP */}
      <div className="flex justify-between items-center">
        <span className="text-gray-500">Friend Requests</span>
        <Link href="/" className="text-blue-500 text-xs">See all</Link>
      </div>
      {/* BOTTOM USERS*/}
      <div className="flex flex-col gap-4 mt-4">
        {/* person 1 */}
        <FriendRequestList requests={followRequests} />
      </div>
    </div>
  )
}

export default FriendRequests;