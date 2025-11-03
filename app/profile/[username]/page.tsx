import Feed from "@/app/component/feed/Feed";
import LeftMenu from "@/app/component/leftMenu/LeftMenu";
import RightMenu from "@/app/component/rightMenu/RightMenu";
import { prisma } from "@/lib/client";
import { auth } from "@clerk/nextjs/server";
import Image from "next/image";
import { notFound } from "next/navigation";

const ProfilePage = async ({ params }: { params: { username: string } }) => {
  const user = await prisma.user.findFirst({
    where: {
      username: params.username,
    },
    include: {
      _count: {
        select: {
          followers: true,
          followings: true,
          posts: true,
        },
      },
    },
  });

  if (!user) return notFound();

  // this is rename the userId to currentUserId,not type definition.
  const { userId: currentUserId } = await auth();

  let isBlocked;
  if (currentUserId) {
    const res = await prisma.block.findFirst({
      where: {
        blockerId: user.id, //this is the user's(path.params) page, extract the userid from path.
        blockedId: currentUserId, //this is the blocked from the currentpage,if ture!
      },
    });
    //this means there is a info from block table to manifest the relation between them.
    if (res) isBlocked = true;
  } else {
    //this means no currentid, so there'll be nobody block it.
    isBlocked = false;
  }

  if (isBlocked) return notFound();

  return (
    <div className="flex gap-6">
      {/* left-side */}
      <div className="hidden xl:block w-[20%]">
        <LeftMenu type="profile" adSize="sm" />
      </div>
      {/* center */}
      <div className="py-2 w-full lg:w-[70%] xl:w-[50%]">
        {/* profile */}
        <div className="flex flex-col gap-4 bg-gray-50 rounded-lg shadow-lg text-sm text-gray-500">
          <div className="h-64 relative">
            <Image
              src={user.cover || "/noCover.png"}
              alt=""
              fill
              sizes="50vw"
              className="object-cover rounded-lg"
              unoptimized
            />

            <Image
              src={user.avatar || "/noAvatar.png"}
              alt=""
              width={100}
              height={100}
              className="absolute bottom-0 right-[50%] translate-1/2 w-25 h-25 object-cover rounded-full border-2 border-white"
            />
          </div>
          <h1 className="pt-9 text-2xl font-bold text-black text-center">
            {user.name && user.surname
              ? user.name + " " + user.surname
              : user.username}
          </h1>
          <div className="w-[50%] flex items-center justify-center gap-12 pb-4 m-auto">
            <div className="flex justify-end flex-1">
              <div className="flex gap-1 flex-col items-center">
                <span className="font-medium">{user._count.posts}</span>
                <span className="text-sm">Posts</span>
              </div>
            </div>

            <div className="flex gap-1 flex-col items-center">
              <span className="font-medium">{user._count.followings}</span>
              <span className="text-sm">Followers</span>
            </div>

            <div className="flex justify-start flex-1">
              <div className="flex gap-1 flex-col items-center">
                <span className="font-medium">{user._count.followers}</span>
                <span className="text-sm">Followings</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-2">
          <Feed username={params.username} />
        </div>
      </div>
      {/* right-side */}
      <div className="hidden lg:block w-[30%]">
        <RightMenu user={user} />
      </div>
    </div>
  );
};

export default ProfilePage;
