import Image from "next/image";
import Link from "next/link";
import { User } from "@prisma/client";
import { prisma } from "@/lib/client";

const UserMediaCard = async ({ user }: { user: User }) => {
  const postWithMedia = await prisma.post.findMany({
    where: {
      userId: user.id,
      img: {
        not: null,
      },
    },
    take: 8,
    orderBy: {
      createdAt: "desc",
    },
    // cacheStrategy: { swr: 60, ttl: 60 },
  });

  return (
    <div className="p-4 flex flex-col gap-3 bg-white rounded-lg shadow-lg text-sm text-gray-500">
      {/*  LINE 1 */}
      <div className="flex justify-between items-center">
        <span className="text-gray-500">User Media</span>
        <Link href="/" className="text-blue-500 text-xs">
          See all
        </Link>
      </div>
      {/* PICS */}
      <div className="flex w-full flex-wrap gap-2">
        {postWithMedia.length
          ? postWithMedia.map((post) => {
              return (
                <div
                  className="relative w-[calc(25%-0.375rem)] aspect-[2/3]"
                  key={post.id}
                >
                  <Image
                    src={post.img!}
                    alt=""
                    fill
                    className="rounded-lg object-cover"
                    sizes="5vw"
                  />
                </div>
              );
            })
          : "No media found!"}
      </div>
    </div>
  );
};

export default UserMediaCard;
