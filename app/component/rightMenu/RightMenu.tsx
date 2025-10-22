import Ad from "../Ad";
import Birthdays from "./Birthdays";
import FriendRequests from "./FriendRequests";
import UserInfoCard from "./UserInfoCard";
import UserMediaCard from "./UserMediaCard";
import { User } from "../../generated/prisma";
import { Suspense } from "react";

const RightMenu = ({user}:{user?:User | null}) => {
  return (
    <div className="py-2 flex flex-col gap-4">
      {user && (
        <>
          <Suspense fallback="loading...">
            <UserInfoCard user={user}/>
          </Suspense>
          <Suspense fallback="loading...">
            <UserMediaCard user={user}/>
          </Suspense>
        </>
      )}
      <FriendRequests/>
      <Birthdays/>
      <Ad size="md"/>
    </div>
  )
}

export default RightMenu;