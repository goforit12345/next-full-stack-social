import Image from "next/image";
import LeftMenu from "./component/LeftMenu";
import RightMenu from "./component/RightMenu";
import Stories from "./component/Stories";
import AddPost from "./component/AddPost";
import Feed from "./component/Feed";

export default function Homepage() {
  return (
    <div className="flex gap-6">
      {/* left-side */}
      <div className="hidden xl:block w-[20%]"><LeftMenu/></div>
      {/* center */}
      <div className="w-full lg:w-[70%] xl:w-[50%]">
        <div className="flex flex-col gap-4 pt-2">
          <Stories/>
          <AddPost/>
          <Feed/>
        </div>
      </div>
      {/* right-side */}
      <div className="hidden lg:block w-[30%]"><RightMenu/></div>
    </div>
  );
}
