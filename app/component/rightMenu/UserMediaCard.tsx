import Image from "next/image";
import Link from "next/link";
import { User } from "../../generated/prisma";

const UserMediaCard = ({user}:{user:User}) => {
  return (
    <div className="p-4 flex flex-col gap-3 bg-white rounded-lg shadow-lg text-sm text-gray-500">
      {/*  LINE 1 */}
      <div className="flex justify-between items-center">
        <span className="text-gray-500">User Media</span>
        <Link href="/" className="text-blue-500 text-xs">See all</Link>
      </div>
      {/* PICS */}
      <div className="flex w-full flex-wrap gap-2">
        {
          Array.from({length:8},(_,i)=>i+1).map((i)=>{
            return (
              <div className="relative w-[calc(25%-0.375rem)] aspect-[2/3]" key={i}>
              <Image src={`https://images.pexels.com/photos/${34354810 + i}/pexels-photo-${34354810 + i}.jpeg`} alt="" fill className="rounded-lg object-fit" sizes="5vw"/>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default UserMediaCard;