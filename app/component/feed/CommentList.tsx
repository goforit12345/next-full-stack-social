"use client";
import { addComment } from "@/lib/followingSideActions";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import { useOptimistic, useState, useTransition } from "react";

type commentType = {
  user: {
    name: string | null;
    id: string;
    desc: string | null;
    createdAt: Date;
    username: string;
    avatar: string | null;
    cover: string | null;
    surname: string | null;
    city: string | null;
    school: string | null;
    work: string | null;
    website: string | null;
  };
} & {
  postId: number;
  id: number;
  desc: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
};

const CommentList = ({
  comments,
  postId,
}: {
  comments: commentType[];
  postId: number;
}) => {
  const [commentState, setCommentState] = useState(comments);
  const [desc, setDesc] = useState("");

  const { isSignedIn, user, isLoaded } = useUser();
  const [isPending, startTransition] = useTransition();

  const [optimisticComments, addOptimisticComments] = useOptimistic(
    commentState,
    (state, value: commentType[]) => [...state, ...value]
  );

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    return <div>Sign in to view this page</div>;
  }

  const add = async () => {
    if (!user || !desc) return;
    const optimisticComment: commentType = {
      id: Math.random(),
      desc,
      createdAt: new Date(Date.now()),
      updatedAt: new Date(Date.now()),
      userId: user.id,
      postId: postId,
      user: {
        id: user.id,
        username: "Sending Please Waiting!",
        avatar: user.imageUrl || "/noAvatar.png",
        cover: "",
        desc: "",
        name: "",
        surname: "",
        city: "",
        work: "",
        school: "",
        website: "",
        createdAt: new Date(Date.now()),
      },
    };
    startTransition(async () => {
      addOptimisticComments([optimisticComment]);
      try {
        const createdComment = await addComment(postId, desc);
        setCommentState((prev) => [createdComment, ...prev]);
      } catch (err) {
        addOptimisticComments([]);
      }
    });
  };

  return (
    <>
      <div className="flex items-center gap-4">
        <Image
          src={user?.imageUrl || "noAvatar.png"}
          alt=""
          width={32}
          height={32}
          className="w-8 h-8 rounded-full"
        />
        <form
          onSubmit={(e) => {
            e.preventDefault(); // 阻止默认刷新
            add(); // 调用你的 add 函数
          }}
          className="px-2 flex flex-1 items-center bg-slate-100 rounded-full"
        >
          <input
            type="text"
            value={desc} // controlled input
            onChange={(e) => setDesc(e.target.value)} // 更新 desc
            className="bg-transparent outline-none flex-1 h-8"
            placeholder="Write a comment..."
          />
          <button type="submit">
            <Image
              src="/share.png" // 你可以换成 emoji 或 send 图标
              alt="send"
              width={16}
              height={16}
              className="w-4 h-4 cursor-pointer"
            />
          </button>
        </form>
      </div>

      {optimisticComments.length
        ? optimisticComments.map((comment) => (
            <div className="flex flex-col" key={comment.id}>
              {/* avatar - name - moreicon */}
              <div className="flex gap-4">
                <Image
                  src={comment.user.avatar || "noAvatar.png"}
                  alt=""
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full"
                />
                <span>
                  {comment.user.name && comment.user.surname
                    ? comment.user.name + " " + comment.user.surname
                    : comment.user.username}
                </span>
                <Image
                  src="/more.png"
                  alt=""
                  width={16}
                  height={16}
                  className="w-4 h-4 rounded-full ml-auto cursor-pointer"
                />
              </div>
              {/* commentParagraph - likes and replys */}
              <div className="flex flex-col pl-12 pr-6 gap-2">
                <p>{comment.desc}</p>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <Image
                    src="/like.png"
                    alt="pic"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  <span>|</span>
                  <span>123 Likes</span>
                  <span>Replys</span>
                </div>
              </div>
            </div>
          ))
        : "No comments out there!"}
    </>
  );
};

export default CommentList;
