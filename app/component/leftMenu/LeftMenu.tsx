import Link from "next/link";
import ProfileCard from "./ProfileCard";
import Image from "next/image";

import leftMenuIcons from "@/public/data/leftMenuIcons.json";
import { Fragment } from "react";
import Ad from "../Ad";

const LeftMenu = ({
  type = "home",
  adSize,
}: {
  type: "home" | "profile";
  adSize: "sm" | "md" | "lg";
}) => {
  return (
    <div className="py-2 flex flex-col gap-4">
      {type === "home" && <ProfileCard />}
      <div className="p-4 flex flex-col gap-1 bg-white rounded-lg shadow-lg text-sm text-gray-500">
        {leftMenuIcons.map((item) => (
          <Fragment key={item.title}>
            <Link
              href="/"
              className="flex gap-4 items-center p-1 rounded-lg hover:bg-slate-100"
              key={item.title}
            >
              <Image src={item.src} alt="" width={20} height={20} />
              <span>{item.title}</span>
            </Link>
            <hr className="border-t-1 border-gray-100 w-[80%] self-center" />
          </Fragment>
        ))}
      </div>

      <Ad adSize={adSize} />
    </div>
  );
};

export default LeftMenu;
