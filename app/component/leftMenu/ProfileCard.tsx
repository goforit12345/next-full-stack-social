import { prisma } from "@/lib/client";
import { auth } from "@clerk/nextjs/server";
import Image from "next/image";

const ProfileCard = async () => {
  // 给解构出来的变量添加类型是多余的，而且通常会降低代码的可读性
  const { userId } = await auth();

  if (!userId) return null;

  const user = await prisma.user.findFirst({
    where: {
      id: userId,
    },
    include: {
      _count: {
        select: {
          followers: true,
        },
      },
    },
  });

  console.log(user);
  if (!user) return null;

  return (
    <div className="p-4 flex flex-col gap-4 bg-white rounded-lg shadow-lg text-sm text-gray-500">
      <div className="h-20 relative">
        <Image
          src={user.cover || "/noCover.png"}
          alt=""
          fill
          sizes="20vw"
          className="object-cover rounded-lg"
        />
        <Image
          src={user.avatar || "/noAvatar.png"}
          alt=""
          width={48}
          height={48}
          className="absolute bottom-0 right-[50%] translate-x-1/2 translate-y-1/2 w-12 h-12 object-cover rounded-full border-2 border-white"
        />
      </div>
      <span className="pt-2 text-base font-semibold text-black text-center">
        {user.name && user.surname
          ? user.name + " " + user.surname
          : user.username}
      </span>
      {/* NUM OF FOLLOWERS */}
      <div className="flex justify-center gap-2 items-center">
        <div className="flex gap-0.5">
          {[0, 1, 2].map((i) => (
            <Image
              src="https://images.pexels.com/photos/23948964/pexels-photo-23948964.jpeg"
              alt=""
              width={20}
              height={20}
              className="w-5 h-5 object-cover rounded-full"
              key={i}
            />
          ))}
        </div>
        <span>{user._count.followers} Followers</span>
      </div>
      {/* BUTTOM */}
      <button className="bg-blue-500 rounded-xl p-2 text-white w-fit m-auto">
        <span>My Profile</span>
      </button>
    </div>
  );
};

export default ProfileCard;
