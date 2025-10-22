import { prisma } from "@/lib/client";
import { auth } from "@clerk/nextjs/server";
import Image from "next/image"
const AddPost = async () => {
  
  // auth is a function of clerk, used for fetching the data from
  // authtication, and is async + await.(userId, sessionId, getToken)
  const {userId} = await auth();

  return (
  <div className="p-4 bg-white rounded-lg flex flex-col gap-2     shadow-md">
    <div className="flex gap-4 justify-between items-center text-sm">
      {/* AVATAR */}
      <Image src="https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg" alt="pic" width={48} height={48} className="w-12 h-12 rounded-full" />
      {/* POST */}
      <div className="flex-1">
        {/* TEXT INPUT */}
        <form action="" className="flex gap-4">
          <textarea name="desc" id="" placeholder=" what's you plan?"
          className="flex-1 bg-slate-100 h-15 rounded-xl"></textarea>
          <Image src="/emoji.png" alt="pic" width={20} height={20} className="w-5 h-5 rounded-full mt-auto" />
          <button type="submit">send</button>
        </form>
      </div>
        
    </div>
     {/* POST OPTIONS ⭐changing to other paragraph is flex-wrap*/}
    <div className="w-full flex gap-2 md:gap-4 items-center text-gray-400
        justify-start flex-wrap pl-16 text-sm">
    <div className="flex items-center gap-1 cursor-pointer">
      <Image src="/addimage.png" alt="pic" width={16} height={16} className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200" />
      photo
    </div>

    <div className="flex items-center gap-1 cursor-pointer">
      <Image src="/addVideo.png" alt="pic" width={16} height={16} className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200 " />
      Video
    </div>
    <div className="flex items-center gap-1 cursor-pointer">
      <Image src="/addEvent.png" alt="pic" width={16} height={16} className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200 " />
      Event
    </div>
    <div className="flex items-center gap-1 cursor-pointer">
      <Image src="/poll.png" alt="pic" width={16} height={16} className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200 " />
      Poll
    </div>
    </div>
  </div>
  )
}

export default AddPost;