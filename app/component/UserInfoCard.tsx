import { Long_Cang } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const UserInfoCard = ({userId}:{userId?:string}) => {
  return (
    <div className="p-4 flex flex-col gap-3 bg-white rounded-lg shadow-lg text-sm text-gray-500">
      {/*  LINE 1 */}
      <div className="flex justify-between items-center">
        <span className="text-gray-500">User Information</span>
        <Link href="/" className="text-blue-500 text-xs">See all</Link>
      </div>
      {/* LINE 2 */}
      <div className="">
        <span className="text-black font-bold text-base pr-2">Ruby Pope</span>
        <span>@Mozambique</span>
      </div>
      {/* LINE 3 PARAGRAPH */}
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus fugiat possimus voluptate libero quaerat illo nostrum itaque!🤣</p>
      {/* LINE 4 - 7 INFORMATION */}
      <div className="flex items-center gap-2">
        <Image src="/map.png" alt="" height={16} width={16} className="w-4 h-4" />
        <span>Living in <strong>Denver</strong></span>
      </div>
      <div className="flex items-center gap-2">
        <Image src="/school.png" alt="" height={16} width={16} className="w-4 h-4" />
        <span>Went to <strong>Edgar High School</strong></span>
      </div>
      <div className="flex items-center gap-2">
        <Image src="/work.png" alt="" height={16} width={16} className="w-4 h-4" />
        <span>Works at <strong>Apple Inc.</strong></span>
      </div>
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <Image src="/link.png" alt="" height={16} width={16} className="w-4 h-4" />
          <span className="text-blue-500 font-medium">lama.dev</span>
        </div>
        <div className="flex items-center gap-2">
          <Image src="/date.png" alt="" height={16} width={16} className="w-4 h-4" />
          <span className="">Joined {`${new Date().toLocaleDateString('en-US',{year:"numeric", month:"long", day: "2-digit"})}`}</span>
        </div>
      </div>
      {/* LINE 8 BUTTON */}
      <button className="w-full rounded-lg bg-blue-500 text-white py-2 cursor-pointer">Following</button>
      {/* LINE 9 BLOCK? */}
      <span className="ml-auto cursor-pointer">Block User</span>
    </div>
  )
}

export default UserInfoCard;