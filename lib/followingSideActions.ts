"use server"

import { auth } from "@clerk/nextjs/server"
import { prisma } from "./client";

export const switchFollow = async (userId:string) => {
  const {userId:currentId} = await auth();

  if(!currentId) {
    throw new Error("User is not authenticated!");
  }
  // 这些操作是单纯从当前用户follow别人而设定的。实际上accept应该是从目标用户的界面进行处理，所以其实应该是另外一个函数，如果这里不做相关处理的话。
  try{
    const existingFollow = await prisma.follower.findFirst({
      where: {
        followerId: currentId,
        followingId: userId,
      }
    })
    // this is switch,so if you followed this guy, the function is ready to break the relationship.
    if(existingFollow){
      await prisma.follower.delete({
        where: {
          id: existingFollow.id,
        }
      })
    }else{ // haven't followed the guy.
      const existingFollowRequest = await prisma.followRequest.findFirst({
        where: {
          senderId: currentId,
          receiverId: userId,
        }
      })
      if(existingFollowRequest){
        await prisma.followRequest.delete({
          where:{
            id:existingFollowRequest.id,
          }
        })
      }else{
        await prisma.followRequest.create({
          data: {
            senderId: currentId,
            receiverId: userId,
          }
        })
      }
    }

  }catch(err){
    console.log(err)
    throw new Error("Something went wrong!");
  }

}
