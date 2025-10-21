import Image from "next/image";

const Stories = () => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md overflow-auto scrollbar-hide text-sm">
      <div className="flex gap-8 w-max" >
        {/* the circle img and storyName encapsulated. */}
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Image src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg" alt="" width={80} height={80} className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"/>
          <span className="font-medium">Jeffrey</span>
        </div>
        
      </div>
    </div>
  )
}

export default Stories;