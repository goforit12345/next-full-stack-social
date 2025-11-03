import { auth } from "@clerk/nextjs/server";
import Post from "./Post";
import { prisma } from "@/lib/client";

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

const Feed = async ({ username }: { username?: string }) => {
  const { userId: currentUserId } = await auth();

  let posts: PostType[] = [];

  if (username) {
    posts = await prisma.post.findMany({
      where: {
        user: {
          username: username,
        },
      },
      include: {
        user: true,
        likes: {
          select: {
            userId: true,
          },
        },
        _count: {
          select: {
            comments: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  if (!username && currentUserId) {
    const following = await prisma.follower.findMany({
      where: {
        followerId: currentUserId,
      },
      select: {
        followingId: true,
      },
    });

    const followingIds = following.map((f) => f.followingId);
    const ids = [currentUserId, ...followingIds];

    posts = await prisma.post.findMany({
      where: {
        userId: {
          in: ids,
        },
      },
      include: {
        user: true,
        likes: {
          select: {
            userId: true,
          },
        },
        _count: {
          select: {
            comments: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  return (
    <div className="p-4 bg-white rounded-lg flex flex-col gap-12 shadow-md">
      {posts.length
        ? posts?.map((post) => {
            return <Post post={post} key={post.id} />;
          })
        : "No posts found!"}
    </div>
  );
};

export default Feed;
