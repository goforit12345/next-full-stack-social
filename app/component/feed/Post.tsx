import Image from "next/image";
import Comments from "./Comments";
import { Prisma } from "@prisma/client";
import PostInteraction from "./PostInteraction";
import { Suspense } from "react";
import PostInfo from "./PostInfo";
import { useUser } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

type PostType = {
  user: {
    desc: string | null;
    id: string;
    username: string;
    createdAt: Date;
    avatar: string | null;
    cover: string | null;
    name: string | null;
    surname: string | null;
    city: string | null;
    school: string | null;
    work: string | null;
    website: string | null;
  };
  likes: {
    userId: string;
  }[];
  _count: {
    comments: number;
  };
} & {
  img: string | null;
  desc: string;
  id: number;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
};

const Post = async ({ post }: { post: PostType }) => {
  const { userId } = await auth();
  return (
    <div className="flex flex-col gap-4">
      {/* USER PROFILE */}
      <div className="flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <Image
            src={post.user.avatar || "/noAvatar.png"}
            alt="pic"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full "
          />
          <span>
            {post.user.name && post.user.surname
              ? post.user.name + " " + post.user.surname
              : post.user.username}
          </span>
        </div>
        {post.user.id === userId && <PostInfo postId={post.id} />}
      </div>

      {/* DESCRIP */}
      <div className="flex flex-col gap-4">
        <div className="w-full min-h-96 relative ">
          <Image
            src={post.img || "/noCover.png"}
            alt="pic"
            width={400}
            height={400}
            className="w-full"
          />
          <p className="mt-2">{post.desc}</p>
        </div>
      </div>

      {/* INTERACTION */}
      <Suspense fallback="Loading...">
        <PostInteraction
          postId={post.id}
          likes={post.likes}
          commentNumber={post._count.comments}
        />
        {/* COMMENTS */}
        <Comments postId={post.id} />
      </Suspense>
    </div>
  );
};

export default Post;
