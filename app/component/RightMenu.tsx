import Ad from "./Ad";
import Birthdays from "./Birthdays";
import FriendRequests from "./FriendRequests";
import UserInfoCard from "./UserInfoCard";
import UserMediaCard from "./UserMediaCard";

const RightMenu = ({userId}:{userId?:string}) => {
  return (
    <div className="py-2 flex flex-col gap-4">
      {userId && (
        <>
          <UserInfoCard userId={userId}/>
          <UserMediaCard userId={userId}/>
        </>
      )}
      <FriendRequests/>
      <Birthdays/>
      <Ad size="md"/>
    </div>
  )
}

export default RightMenu;