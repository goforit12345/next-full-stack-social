
import Feed from "@/app/component/Feed";
import LeftMenu from "@/app/component/LeftMenu";
import RightMenu from "@/app/component/RightMenu";
import Image from "next/image";

const ProfilePage = async ({params}:{params:{id:string}}) => {
  const {id} = await params;
 
  return (
    <div className="flex gap-6">
      {/* left-side */}
      <div className="hidden xl:block w-[20%]"><LeftMenu type="profile"/></div>
      {/* center */}
      <div className="py-2 w-full lg:w-[70%] xl:w-[50%]">
        {/* profile */}
        <div className="flex flex-col gap-4 bg-gray-50 rounded-lg shadow-lg text-sm text-gray-500">
          <div className="h-64 relative">
            <Image src="https://images.pexels.com/photos/610293/pexels-photo-610293.jpeg" alt="" fill sizes="50vw" className="object-cover rounded-lg"/>
            <Image src="https://images.pexels.com/photos/34386693/pexels-photo-34386693.jpeg" alt="" width={100} height={100} className="absolute bottom-0 right-[50%] translate-1/2 w-25 h-25 object-cover rounded-full border-2 border-white"/>
          </div>
          <h1 className="pt-9 text-2xl font-bold text-black text-center">Jay Daniel</h1>
          <div className="w-[50%] flex items-center justify-center gap-12 pb-4 m-auto">
            <div className="flex justify-end flex-1">
            <div className="flex gap-1 flex-col items-center">
              <span className="font-medium">123</span>
              <span className="text-sm">Posts</span>
            </div>
            </div>

            <div className="flex gap-1 flex-col items-center">
              <span className="font-medium">1.2K</span>
              <span className="text-sm">Followers</span>
            </div>

            <div className="flex justify-start flex-1">
              <div className="flex gap-1 flex-col items-center">
                <span className="font-medium">123</span>
                <span className="text-sm">Following</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-2">
          <Feed/>
        </div>
      </div>
      {/* right-side */}
      <div className="hidden lg:block w-[30%]"><RightMenu userId={id}/></div>
    </div>
  )
}

export default ProfilePage;