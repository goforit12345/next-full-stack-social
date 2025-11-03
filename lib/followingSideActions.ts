"use server";

import { auth } from "@clerk/nextjs/server";
import { prisma } from "./client";
import z from "zod";
import { revalidatePath } from "next/cache";

export const switchFollow = async (userId: string) => {
  // 这里需要获取clerk验证Id，是因为前端可以伪造请求来获取这个函数，这样可以篡改数据库，有安全风险。
  const { userId: currentId } = await auth();

  if (!currentId) {
    throw new Error("User is not authenticated!");
  }

  // 校验目标用户存在（防止对不存在的 id 做操作）
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) throw new Error("Target user not found");

  // 这些操作是单纯从当前用户follow别人而设定的。实际上accept应该是从目标用户的界面进行处理，所以其实应该是另外一个函数，如果这里不做相关处理的话。
  try {
    const existingFollow = await prisma.follower.findFirst({
      where: {
        followerId: currentId,
        followingId: userId,
      },
    });
    // this is switch,so if you followed this guy, the function is ready to break the relationship.
    if (existingFollow) {
      await prisma.follower.delete({
        where: {
          id: existingFollow.id,
        },
      });
    } else {
      // haven't followed the guy.
      const existingFollowRequest = await prisma.followRequest.findFirst({
        where: {
          senderId: currentId,
          receiverId: userId,
        },
      });
      if (existingFollowRequest) {
        await prisma.followRequest.delete({
          where: {
            id: existingFollowRequest.id,
          },
        });
      } else {
        await prisma.followRequest.create({
          data: {
            senderId: currentId,
            receiverId: userId,
          },
        });
      }
    }
  } catch (err) {
    console.log(err);
    throw new Error("Something went wrong!");
  }
};

export const switchBlock = async (userId: string) => {
  const { userId: currentUserId } = await auth();

  if (!currentUserId) {
    throw new Error("User is not authenticated!");
  }

  try {
    const blockRes = await prisma.block.findFirst({
      where: {
        blockerId: currentUserId,
        blockedId: userId,
      },
    });

    if (blockRes) {
      await prisma.block.delete({
        where: {
          id: blockRes.id,
        },
      });
    } else {
      await prisma.block.create({
        data: {
          blockerId: currentUserId,
          blockedId: userId,
        },
      });
    }
  } catch (err) {
    console.log("Something went wrong: ", err);
    throw new Error("Something went wrong!");
  }
};

// targetSide Actions

export const acceptFollowRequest = async (userId: string) => {
  const { userId: currentUserId } = await auth();

  if (!currentUserId) {
    throw new Error("User is not Authenticated!");
  }
  try {
    const existingFollowRequest = await prisma.followRequest.findFirst({
      where: {
        senderId: userId,
        receiverId: currentUserId,
      },
    });

    if (existingFollowRequest) {
      await prisma.followRequest.delete({
        where: {
          id: existingFollowRequest.id,
        },
      });
    }
    await prisma.follower.create({
      data: {
        followerId: userId,
        followingId: currentUserId,
      },
    });
  } catch (err) {
    console.log(err);
    throw new Error("Something went wrong on the acceptingRequest!");
  }
};

export const declineFollowRequest = async (userId: string) => {
  const { userId: currentUserId } = await auth();

  if (!currentUserId) {
    throw new Error("User is not Authenticated!");
  }
  try {
    const existingFollowRequest = await prisma.followRequest.findFirst({
      where: {
        senderId: userId,
        receiverId: currentUserId,
      },
    });

    if (existingFollowRequest) {
      await prisma.followRequest.delete({
        where: {
          id: existingFollowRequest.id,
        },
      });
    }
  } catch (err) {
    console.log(err);
    throw new Error("Something went wrong on the acceptingRequest!");
  }
};

// 这个函数直接作为form的action
type ActionState = {
  success: boolean;
  message: string;
  error: boolean;
};
export const updateProfile = async (
  prevState: ActionState,
  payload: { formData: FormData; cover: string }
): Promise<ActionState> => {
  const { formData, cover } = payload;
  const fields = Object.fromEntries(formData);
  const filterFields = Object.fromEntries(
    Object.entries(fields).filter(([_, value]) => value !== "")
  );

  const Profile = z.object({
    cover: z.string().optional(),
    name: z.string().trim().max(60).optional(),
    surname: z.string().trim().max(60).optional(),
    desc: z.string().max(255).optional(),
    city: z.string().max(60).optional(),
    school: z.string().max(60).optional(),
    work: z.string().max(60).optional(),
    website: z.string().max(60).optional(),
  });

  const { userId: currentUserId } = await auth();
  if (!currentUserId) {
    return {
      success: true,
      error: false,
      message: "Profile updated successfully!",
    };
  }

  try {
    const validatedData = Profile.parse({ cover, ...filterFields });
    await prisma.user.update({
      where: { id: currentUserId },
      data: validatedData,
    });
    return {
      success: true,
      error: false,
      message: "Profile updated successfully!",
    };
  } catch (err) {
    console.log(err);
    return {
      success: false,
      error: true,
      message: "Failed to update profile!",
    };
  }
};

export const switchLike = async (postId: number) => {
  const { userId: currentUserId } = await auth();
  if (!currentUserId) throw new Error("User is not authenticated!");

  try {
    const existingLike = await prisma.like.findFirst({
      where: { postId, userId: currentUserId },
    });

    if (existingLike) {
      await prisma.like.delete({ where: { id: existingLike.id } });
    } else {
      await prisma.like.create({
        data: { postId, userId: currentUserId },
      });
    }
  } catch (err) {
    console.log(err);
    throw new Error("Something went wrong!");
  }
};

export const addComment = async (postId: number, desc: string) => {
  const { userId: currentUserId } = await auth();
  if (!currentUserId) throw new Error("User is not authenticated!");

  try {
    const createdComment = await prisma.comment.create({
      data: {
        desc,
        userId: currentUserId,
        postId,
      },
      include: {
        user: true,
      },
    });
    return createdComment;
  } catch (err) {
    throw new Error("Something went wrong!");
  }
};

export const addPost = async (formData: FormData, img: string) => {
  const desc = formData.get("desc") as string;
  const Desc = z.string().min(2).max(255);

  const { userId } = await auth();
  if (!desc) return;
  if (!userId) throw new Error("User is not authenticated!");

  try {
    const validatedData = Desc.parse(desc);
    await prisma.post.create({
      data: {
        desc: validatedData,
        userId,
        img,
      },
    });
    revalidatePath("/");
  } catch (err) {
    console.log(err);
  }
};

export const addStory = async (img: string) => {
  const { userId } = await auth();
  if (!userId) throw new Error("User is not authenticated!");
  try {
    const createdStory = await prisma.story.create({
      data: {
        userId,
        img,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
      include: {
        user: true,
      },
    });
    return createdStory;
  } catch (err) {
    console.log(err);
  }
};

export const deletePost = async (postId:number) => {
  const {userId} = await auth();
  if(!userId) throw new Error("User is not authenticated!")
  try{
    await prisma.post.delete({
      where: {
        id: postId,
        userId,
      }
    })
    revalidatePath("/");
  }catch(err){
    
  }
}
