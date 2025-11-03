"use client"
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import Image from "next/image";
import narbarData from "@/public/data/narbar.json";
import { ClerkLoaded, ClerkLoading, UserButton } from "@clerk/nextjs";
import { SignedIn, SignedOut } from "@clerk/nextjs";

const NarBar = () => {
  return (
    <div className="h-24 flex items-center justify-between">
      {/* left */}
      <div className="font-bold text-xl text-blue-600 md:hidden lg:block w-[15%]">
        <Link href='/'>LAMASOCIAL</Link>
      </div>
      {/* center */}
      <div className="hidden md:flex w-[70%] lg:flex justify-center text-sm gap-4">
        {/* links */}
        <div className="flex gap-2">
          {narbarData.map((item)=>{
            return (
              <Link href='/' className="flex gap-2 items-center " key={item.title}>
                <Image src={`/${item.img}`} alt={`${item.title}`} width={16} height={16} 
                className="w-4 h-4"/>
                <span>{item.title}</span>
              </Link>
            )
          })}
        </div>
        <div className="hidden xl:flex p-2 bg-slate-100 items-center rounded-2xl">
          <input type="text" placeholder="search..." className="inline-block outline-none bg-slate-100 placeholder:text-black" />
          <Image src='/search.png' alt="search" width={16} height={16} />
        </div>
      </div>
        {/* right-area */}
      <div className="w-[15%] flex items-center justify-end text-sm">
        {/* clerk占位，鉴权和加载等提前占位 */}
        <ClerkLoading>
          <div
            className="inline-block h-4 w-4 animate-spin rounded-full border-3 border-solid border-current border-e-transparent align-[-0.125em] text-surface motion-reduce:animate-[spin_1.5s_linear_infinite] dark:text-white"
            role="status">
          </div>
        </ClerkLoading>
        <ClerkLoaded>
          <SignedIn>
            <div className="flex gap-4 items-center">
              <div className="cursor-pointer">
                <Image src="/people.png" alt="people" width={20} height={20} />
              </div>
              <div className="cursor-pointer">
                <Image src="/messages.png" alt="message" width={20} height={20} />
              </div>
              <div className="cursor-pointer">
                <Image src="/notifications.png" alt="notifications" width={20} height={20} />
              </div>
              <UserButton />
            </div>
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in" className="hidden md:flex items-center gap-2">
              <Image src="/login-24.png" alt="login" width={16} height={16} className="w-4 h-4" />
              <span>Login/Registor</span>
            </Link>
          </SignedOut>
        </ClerkLoaded>
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </div>
  )
}

export default NarBar;