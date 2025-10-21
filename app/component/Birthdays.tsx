import Image from "next/image";

const Birthdays = () => {
  return (
    <div className="p-4 bg-white shadow-md flex flex-col gap-4 text-sm">
      <span className="text-gray-500 font-bold">Birthdays</span>
      {/* PERSON NAME AVATAR AND CELEBRATE */}
      <div className="flex justify-between items-center">
        {/* avatar and name */}
        <div className="flex items-center gap-2">
          <Image src="https://images.pexels.com/photos/16642616/pexels-photo-16642616.jpeg" alt="" width={32} height={32} className="w-8 h-8 rounded-full"/>
          <span className="font-bold text-gray-700">Olivia Salazar</span>
        </div>
        {/* celebrate */}
        <div className="flex items-center gap-2">
          <button className="bg-blue-500 rounded-md px-1 cursor-pointer text-white">Celebrate!</button>
        </div>
      </div>
      {/*  UPCOMMING BIRTHDAYS */}
      <div className="flex items-center gap-4 px-2 py-4 bg-slate-100 rounded-xl text-xs text-gray-500">
        <Image src="/gift.png" alt="" width={24} height={24} className="w-6 h-6 outline-1 outline-blue-200 outline-offset-2"/>
        <div className="x">
          <h3 className="font-bold">Upcoming Birthdays</h3>
          <span>see other 16 have upcoming birthdays</span>
        </div>
      </div>
    </div>
  )
}

export default Birthdays;