"use client"
import { acceptFollowRequest, declineFollowRequest } from "@/lib/followingSideActions";
import { FollowRequest, User } from "@prisma/client";
import Image from "next/image";
import { useOptimistic, useState } from "react";

type requestsWithSender = FollowRequest & {
  sender: User
}
const FriendRequestList = ({requests}:{requests:requestsWithSender[]}) => {

  const [requestState, setRequestState] = useState(requests);

  const accept = async (requestId:number, userId:string) => {
    removeOptimisticRequest(requestId);
    try{
      await acceptFollowRequest(userId);
      setRequestState((prev) => prev.filter(req => req.id !== requestId));
    }catch(err){
      throw new Error("Something Went Wrong on accepting!")
    }
  }
  const decline = async (requestId:number, userId:string) => {
    removeOptimisticRequest(requestId);
    try{
      await declineFollowRequest(userId);
      setRequestState((prev) => prev.filter(req => req.id !== requestId));
    }catch(err){
      throw new Error("Something Went Wrong on declining!")
    }
  }

  // value参数是removeOptimisticRequest的入参，如果没有value表示没有入参。这里filter就可以filter掉想要去除的id列表项。
  const [optimisticRequests, removeOptimisticRequest] = useOptimistic(requestState, (state,value:number)=> state.filter(req => req.id !== value));

  return (
    optimisticRequests.map((request) => 
      (<div className="flex justify-between items-center" key={request.id}>
          {/* avatar and name */}
          <div className="flex items-center gap-2">
            <Image src={request.sender.avatar || "/noAvatar.png"} alt="" width={32} height={32} className="w-8 h-8 rounded-full"/>
            <span className="font-bold text-gray-700">{(request.sender.name && request.sender.surname) ? request.sender.name + " " + request.sender.surname : request.sender.username}</span>
          </div>
          {/* accepted and rejected */}
          <div className="flex items-center gap-2">
            <form action={()=>accept(request.id, request.sender.id)}>
              <button>
            <Image src="/accept.png" alt="" width={20} height={20} className="rounded-full"/>
              </button>
            </form>
            <form action={()=>decline(request.id, request.sender.id)}>
              <button>
            <Image src="/reject.png" alt="" width={20} height={20} className="rounded-full"/>
              </button>
            </form>
          </div>
        </div>)
    )
    
  )
}

export default FriendRequestList;