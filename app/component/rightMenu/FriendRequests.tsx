import Link from "next/link";
import Image from "next/image";

const FriendRequests = () => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-lg text-sm">
      {/*   TOP */}
      <div className="flex justify-between items-center">
        <span className="text-gray-500">Friend Requests</span>
        <Link href="/" className="text-blue-500 text-xs">See all</Link>
      </div>
      {/* BOTTOM USERS*/}
      <div className="flex flex-col gap-4 mt-4">
        {/* person 1 */}
        <div className="flex justify-between items-center">
          {/* avatar and name */}
          <div className="flex items-center gap-2">
            <Image src="https://images.pexels.com/photos/16642616/pexels-photo-16642616.jpeg" alt="" width={32} height={32} className="w-8 h-8 rounded-full"/>
            <span className="font-bold text-gray-700">Olivia Salazar</span>
          </div>
          {/* accepted and rejected */}
          <div className="flex items-center gap-2">
            <Image src="/accept.png" alt="" width={20} height={20} className="rounded-full"/>
            <Image src="/reject.png" alt="" width={20} height={20} className="rounded-full"/>
          </div>
        </div>

        {/* person 2 */}
        <div className="flex justify-between items-center">
          {/* avatar and name */}
          <div className="flex items-center gap-2">
            <Image src="https://images.pexels.com/photos/16642616/pexels-photo-16642616.jpeg" alt="" width={32} height={32} className="w-8 h-8 rounded-full"/>
            <span className="font-bold text-gray-700">Henry Thornton</span>
          </div>
          {/* accepted and rejected */}
          <div className="flex items-center gap-2">
            <Image src="/accept.png" alt="" width={20} height={20} className="rounded-full"/>
            <Image src="/reject.png" alt="" width={20} height={20} className="rounded-full"/>
          </div>
        </div>

        {/* person 3 */}
        <div className="flex justify-between items-center">
          {/* avatar and name */}
          <div className="flex items-center gap-2">
            <Image src="https://images.pexels.com/photos/16642616/pexels-photo-16642616.jpeg" alt="" width={32} height={32} className="w-8 h-8 rounded-full"/>
            <span className="font-bold text-gray-700">Herman Ross</span>
          </div>
          {/* accepted and rejected */}
          <div className="flex items-center gap-2">
            <Image src="/accept.png" alt="" width={20} height={20} className="rounded-full"/>
            <Image src="/reject.png" alt="" width={20} height={20} className="rounded-full"/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FriendRequests;