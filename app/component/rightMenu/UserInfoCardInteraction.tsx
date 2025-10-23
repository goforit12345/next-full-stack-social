"use client"
import { switchBlock, switchFollow } from "@/lib/followingSideActions"
import { useOptimistic, useState } from "react"

const UserInfoCardInteraction = ({
  userId, 
  currentUserId, 
  isUserBlocked, 
  isFollowing, 
  isFollowingSent,
}:{
  userId:string
  currentUserId:string | null
  isUserBlocked:boolean
  isFollowing:boolean 
  isFollowingSent:boolean 
}) => {

  const [userState,setUserState] = useState({
    following: isFollowing,
    blocked: isUserBlocked,
    followingRequestSent: isFollowingSent,
    isSending:false, // this is for optimistic to record where is loading.
  })

  const follow = async () => {
    switchOptimisticFollow("");
    try{
      await switchFollow(userId);
      setUserState(prev => ({
        ...prev,
        following: prev.following && false,
        followingRequestSent: !prev.following && !prev.followingRequestSent ? true : false,
        isSending: false,
      }))
    }catch(err){
      console.log(err);
    }
  }

  const block = async () => {
    switchOptimisticBlock("");
    try{
      await switchBlock(userId);
      setUserState(prev => ({
        ...prev,
        blocked: !!!prev.blocked,
      }))
    }catch(err){
      console.log(err)
    }
  }

  const [optimisticFollow,switchOptimisticFollow] = useOptimistic(
    userState, (state) =>({
      ...state,
      following: state.following && false,
      followingRequestSent: !state.following && !state.followingRequestSent ? true : false,
      isSending: true,
    })
  )
  const [optimisticBlock, switchOptimisticBlock] = useOptimistic(
    userState,(state) => ({
      ...state,
      blocked: !!!state.blocked,
      isSending: true,
    })
  )

  return (
    <>
    <form action={follow}>
      <button className="w-full rounded-lg bg-blue-500 text-white py-2 cursor-pointer flex justify-center items-center">
        {optimisticFollow.following ? "Following" : optimisticFollow.followingRequestSent ? "Friend Request Sent" : "Follow"}
        {optimisticFollow.isSending && <span className="text-xs text-gray-100">&nbsp;&nbsp;(sending...)</span>}
      </button>
    </form>
    <form action={block} className="flex items-end">
      <button className="ml-auto cursor-pointer">
        {optimisticBlock.blocked ? "Unblock User" : "Block User"}
        {optimisticBlock.isSending && <span className="text-xs text-gray-600">&nbsp;&nbsp;(sending...)</span>}
      </button>
    </form>
    </>
  )
}

export default UserInfoCardInteraction;