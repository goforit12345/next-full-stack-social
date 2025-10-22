import Image from "next/image";
const Comments = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* WRITE COMMENTS */}
      <div className="flex items-center gap-4">
        <Image src="https://images.pexels.com/photos/16642616/pexels-photo-16642616.jpeg" alt="" width={32} height={32} className="w-8 h-8 rounded-full"/>
        <div className="px-2 flex flex-1 items-center bg-slate-100 rounded-full">
          <input type="text" className="bg-transparent outline-none flex-1 h-8" placeholder="Write a comment..." />
          <Image src="/emoji.png" alt="" width={16} height={16} className="w-4 h-4 rounded-full"/>
        </div>
      </div>
      {/* EXISTING COMMENTS */}
      <div className="flex flex-col">
        {/* avatar - name - moreicon */}
        <div className="flex gap-4">
          <Image src="https://images.pexels.com/photos/16642616/pexels-photo-16642616.jpeg" alt="" width={32} height={32} className="w-8 h-8 rounded-full"/>
          <span>Olivia Salazar</span>
          <Image src="/more.png" alt="" width={16} height={16} className="w-4 h-4 rounded-full ml-auto cursor-pointer" />
        </div>
        {/* commentParagraph - likes and replys */}
        <div className="flex flex-col pl-12 pr-6 gap-2">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum eos soluta, praesentium sint doloremque eligendi distinctio blanditiis dignissimos corrupti quasi vero, rem recusandae qui et a debitis cumque architecto temporibus.</p>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <Image src="/like.png" alt="pic" width={16} height={16} className="w-4 h-4" />
            <span>|</span>
            <span>123 Likes</span>
            <span>Replys</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Comments;