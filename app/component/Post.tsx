import Image from "next/image";
import Comments from "./Comments";
const Post = (props:{picUrl?:string}) => {
  const {picUrl = "https://images.pexels.com/photos/34355913/pexels-photo-34355913.jpeg"} = props;
  return (
    <div className="flex flex-col gap-4">
      {/* USER PROFILE */}
      <div className="flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <Image src="https://images.pexels.com/photos/2216350/pexels-photo-2216350.jpeg" alt="pic" width={40} height={40} className="w-10 h-10 rounded-full " />
          <span>Lucile Goodwin</span>
        </div>
        <Image src="/more.png" alt="" width={16} height={16} className="w-4 h-4 rounded-full self-start cursor-pointer" />
      </div>

      {/* DESCRIP */}
      <div className="flex flex-col gap-4">
        <div className="w-full min-h-96 relative ">
          <Image src={picUrl}
          alt="pic" width={400} height={400} className="w-full" />
          <p className="mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus iste pariatur maiores culpa expedita, totam quos esse aliquid. Facilis laudantium quibusdam repellendus dolor beatae possimus tempore culpa ex quidem magni.</p>
        </div>
      </div>

      {/* INTERACTION */}
      <div className="flex items-center text-sm gap-6">
        
        <div className="flex items-center bg-slate-100 justify-between gap-4 text-gray-500 p-2 rounded-xl cursor-pointer">
          <Image src="/like.png" alt="pic" width={16} height={16} className="w-4 h-4" />
          <span>|</span>
          <span>123
            <span className="hidden md:inline">Likes</span>
          </span>
        </div>

        <div className="flex gap-4 items-center bg-slate-100 justify-between text-gray-500 p-2 rounded-xl cursor-pointer">
          <Image src="/comment.png" alt="pic" width={16} height={16} className="w-4 h-4" />
          <span>|</span>
          <span>123
            <span className="hidden md:inline">Comments</span>
          </span>
        </div>

        <div className="flex gap-4 items-center bg-slate-100 justify-between text-gray-500 p-2 rounded-xl cursor-pointer ml-auto">
          <Image src="/share.png" alt="pic" width={16} height={16} className="w-4 h-4" />
          <span>|</span>
          <span>123
            <span className="hidden md:inline">Shares</span>
          </span>
        </div>

      </div>

      {/* COMMENTS */}
      <Comments/>
    </div>
  )
}

export default Post;