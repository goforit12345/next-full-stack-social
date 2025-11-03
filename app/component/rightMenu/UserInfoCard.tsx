import Image from "next/image";
import Link from "next/link";
import { dateFormatter } from "../../utils/dateFormatter";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/client";
import UserInfoCardInteraction from "./UserInfoCardInteraction";
import { User } from "@prisma/client";
import UpdateUser from "./UpdateUser";

const UserInfoCard = async ({ user }: { user: User }) => {
  const createAtDate = new Date(user.createdAt);
  const formattedDate = dateFormatter(createAtDate);

  // there're follow and block buttons, follow have two infos, certain or uncertain, uncertain is
  // you sent following request but don't know whether be passed.
  let isUserBlocked = false;
  let isFollowing = false;
  let isFollowingSent = false;

  // currentUser is checked by clerk, indicating the user of the browser.
  // and the user of the page you're checking is fetched from database by params.username!
  const { userId: currentUserId } = await auth();
  if (currentUserId) {
    const blockRes = await prisma.block.findFirst({
      where: {
        blockerId: currentUserId,
        blockedId: user.id,
      },
    });
    isUserBlocked = blockRes ? true : false;

    const followingRes = await prisma.follower.findFirst({
      where: {
        followerId: currentUserId,
        followingId: user.id,
      },
    });

    isFollowing = followingRes ? true : false;

    const followingReqSentRes = await prisma.followRequest.findFirst({
      where: {
        senderId: currentUserId,
        receiverId: user.id,
      },
    });

    isFollowingSent = followingReqSentRes ? true : false;
  }

  return (
    <div className="p-4 flex flex-col gap-3 bg-white rounded-lg shadow-lg text-sm text-gray-500">
      {/*  LINE 1 */}
      <div className="flex justify-between items-center">
        <span className="text-gray-500">User Information</span>
        {currentUserId === user.id ? (
          <UpdateUser user={user} />
        ) : (
          <Link href="/" className="text-blue-500 text-xs cursor-pointer">
            See all
          </Link>
        )}
      </div>
      {/* LINE 2 */}
      <div className="">
        <span className="text-black font-bold text-base pr-2">
          {user.name && user.surname
            ? user.name + " " + user.surname
            : user.username}
        </span>
        <span>@{user.username}</span>
      </div>
      {/* LINE 3 PARAGRAPH */}
      {user.desc ? <p>{user.desc}</p> : <p>no description...</p>}
      {/* LINE 4 - 7 INFORMATION */}
      {user.city && (
        <div className="flex items-center gap-2">
          <Image
            src="/map.png"
            alt=""
            height={16}
            width={16}
            className="w-4 h-4"
          />
          <span>
            Living in <strong>{user.city}</strong>
          </span>
        </div>
      )}
      {user.school && (
        <div className="flex items-center gap-2">
          <Image
            src="/school.png"
            alt=""
            height={16}
            width={16}
            className="w-4 h-4"
          />
          <span>
            Went to <strong>{user.school} School</strong>
          </span>
        </div>
      )}
      {user.work && (
        <div className="flex items-center gap-2">
          <Image
            src="/work.png"
            alt=""
            height={16}
            width={16}
            className="w-4 h-4"
          />
          <span>
            Works at <strong>{user.work}</strong>
          </span>
        </div>
      )}

      <div className="flex justify-between gap-4">
        {user.website && (
          <div className="flex items-center gap-2">
            <Image
              src="/link.png"
              alt=""
              height={16}
              width={16}
              className="w-4 h-4"
            />
            <span
              className="text-blue-500 font-medium truncate cursor-pointer"
              title={user.website}
            >
              {user.website}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Image
            src="/date.png"
            alt=""
            height={16}
            width={16}
            className="w-4 h-4"
          />
          <span className="">Joined at {formattedDate}</span>
        </div>
      </div>
      {/* LINE 8 BUTTON & BLOCK  如果是自己的主页，就没有 interaction card！*/}

      {currentUserId && currentUserId !== user.id && (
        <UserInfoCardInteraction
          userId={user.id}
          isUserBlocked={isUserBlocked}
          isFollowing={isFollowing}
          isFollowingSent={isFollowingSent}
        />
      )}
    </div>
  );
};

export default UserInfoCard;
