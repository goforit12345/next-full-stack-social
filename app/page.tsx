export const dynamic = "force-dynamic";
import LeftMenu from "./component/leftMenu/LeftMenu";
import RightMenu from "./component/rightMenu/RightMenu";
import Stories from "./component/Stories";
import AddPost from "./component/AddPost";
import Feed from "./component/feed/Feed";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/client";
import { User } from "@prisma/client";

export default async function Homepage() {
  const { userId } = await auth();
  let user: User | null;
  if (!userId) {
    user = null;
  } else {
    user = await prisma.user.findFirst({
      where: {
        id: userId,
      },
    });
  }

  return (
    <div className="flex gap-6">
      {/* left-side */}
      <div className="hidden xl:block w-[20%]">
        <LeftMenu type="home" adSize="sm" />
      </div>
      {/* center */}
      <div className="w-full lg:w-[70%] xl:w-[50%]">
        <div className="flex flex-col gap-4 pt-2">
          <Stories />
          <AddPost />
          <Feed />
        </div>
      </div>
      {/* right-side */}
      <div className="hidden lg:block w-[30%]">
        <RightMenu user={user} />
      </div>
    </div>
  );
}
