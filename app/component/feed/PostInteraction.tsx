"use client";

import Image from "next/image";
import Comments from "./Comments";
import { useAuth } from "@clerk/nextjs";
import {
  startTransition,
  useEffect,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import { switchLike } from "@/lib/followingSideActions";

const PostInteraction = ({
  postId,
  likes,
  commentNumber,
}: {
  postId: number;
  likes: { userId: string }[];
  commentNumber: number;
}) => {
  const { isLoaded, userId } = useAuth();

  const [isPending, startTransition] = useTransition();

  const initialIsLiked = userId
    ? likes.map((l) => l.userId.trim()).includes(userId.trim())
    : false;

  const [likeState, setLikeState] = useState({
    likeCount: likes.length,
    isLiked: initialIsLiked,
  });

  useEffect(() => {
    if (isLoaded && userId) {
      setLikeState({
        likeCount: likes.length,
        isLiked: likes.map((l) => l.userId).includes(userId),
      });
    }
  }, [isLoaded, userId, likes]);

  const [optimisticLike, switchOptimisticLike] = useOptimistic(
    likeState,
    (state, _value) => ({
      likeCount: state.isLiked ? state.likeCount - 1 : state.likeCount + 1,
      isLiked: !state.isLiked,
    })
  );

  if (!isLoaded) {
    return <div>Loading Interaction...</div>;
  }

  if (!userId) {
    return <div className="text-red-500">Please log in to interact.</div>;
  }

  const LikeAction = async () => {
    if (!userId) return;

    // 保存当前状态，用于回滚
    const prevState = optimisticLike;

    startTransition(async () => {
      // 乐观更新
      switchOptimisticLike("");

      try {
        await switchLike(postId);
        // 请求成功后不需要额外操作，乐观更新已生效
      } catch (err) {
        console.error("Failed to like:", err);
        // 回滚
        switchOptimisticLike(prevState);
      }
    });
  };

  return (
    <>
      {/* INTERACTION */}
      <div className="flex items-center text-sm gap-6">
        <div className="flex items-center bg-slate-100 justify-between text-gray-500 p-2 rounded-xl cursor-pointer">
          <button onClick={LikeAction} className="pr-4">
            <Image
              src={optimisticLike.isLiked ? "/liked.png" : "/like.png"}
              alt="pic"
              width={16}
              height={16}
              style={{ width: 16, height: 16 }}
              className="w-4 h-4 object-contain"
            />
          </button>
          <span>|</span>
          <span className="pl-4">
            {optimisticLike.likeCount}
            <span className="hidden md:inline">Likes</span>
          </span>
        </div>

        <div className="flex items-center bg-slate-100 justify-between text-gray-500 p-2 rounded-xl cursor-pointer">
          <Image
            src="/comment.png"
            alt="pic"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          <span>|</span>
          <span>
            {commentNumber}
            <span className="hidden md:inline">Comments</span>
          </span>
        </div>

        <div className="flex gap-4 items-center bg-slate-100 justify-between text-gray-500 p-2 rounded-xl cursor-pointer ml-auto">
          <Image
            src="/share.png"
            alt="pic"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          <span>|</span>
          <span>
            123 haven't get the data!
            <span className="hidden md:inline">Shares</span>
          </span>
        </div>
      </div>
    </>
  );
};

export default PostInteraction;
