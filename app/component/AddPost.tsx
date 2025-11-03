"use client";

import { useUser } from "@clerk/nextjs";
import { CldUploadWidget } from "next-cloudinary";
import Image from "next/image";
import { useState, useTransition } from "react";
import AddPostButton from "./rightMenu/AddPostButton";
import { addPost } from "@/lib/followingSideActions";
const AddPost = () => {
  const { isSignedIn, user, isLoaded } = useUser();
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState<any>();
  const [isPending, startTransition] = useTransition();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    return <div>Sign in to view this page</div>;
  }

  // Using Transition to certain the transition is succeded, and after that we can clear our textare.
  // or using formRef, executing formRef.current?.reset()! 这样情况表单较快直接简单。
  const handleSubmit = async (formData: FormData, img: string) => {
    startTransition(async () => {
      await addPost(formData, img);
      setDesc("");
    });
  };

  return (
    <div className="p-4 bg-white rounded-lg flex flex-col gap-2     shadow-md">
      <div className="flex gap-4 justify-between items-center text-sm">
        {/* AVATAR */}
        <Image
          src={user.imageUrl || "/noAvatar.png"}
          alt="pic"
          width={48}
          height={48}
          className="w-12 h-12 rounded-full"
        />
        {/* POST */}
        <div className="flex-1">
          {/* TEXT INPUT */}
          <form
            // action={(formData) =>
            //   addPost(formData, img?.secure_url || "/noCover.png")
            // }
            action={(formData) =>
              handleSubmit(formData, img?.secure_url || "/noCover.png")
            }
            className="flex gap-4"
          >
            <textarea
              name="desc"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              id=""
              placeholder=" what's on your mind?"
              className="flex-1 bg-slate-100 h-15 rounded-xl"
            ></textarea>
            <Image
              src="/emoji.png"
              alt="pic"
              width={20}
              height={20}
              className="w-5 h-5 rounded-full mt-auto"
            />
            <AddPostButton />
          </form>
        </div>
      </div>
      {/* POST OPTIONS ⭐changing to other paragraph is flex-wrap*/}
      <div
        className="w-full flex gap-2 md:gap-4 items-center text-gray-400
        justify-start flex-wrap pl-16 text-sm"
      >
        <CldUploadWidget
          uploadPreset="social"
          onSuccess={(result, { widget }) => {
            setImg(result.info);
            widget.close();
          }}
        >
          {({ open }) => {
            return (
              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => open()}
              >
                <Image
                  src="/addimage.png"
                  alt="pic"
                  width={16}
                  height={16}
                  className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200"
                />
                photo
              </div>
            );
          }}
        </CldUploadWidget>

        <div className="flex items-center gap-1 cursor-pointer">
          <Image
            src="/addVideo.png"
            alt="pic"
            width={16}
            height={16}
            className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200 "
          />
          Video
        </div>
        <div className="flex items-center gap-1 cursor-pointer">
          <Image
            src="/addEvent.png"
            alt="pic"
            width={16}
            height={16}
            className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200 "
          />
          Event
        </div>
        <div className="flex items-center gap-1 cursor-pointer">
          <Image
            src="/poll.png"
            alt="pic"
            width={16}
            height={16}
            className="w-4 h-4 outline-offset-1 outline-1 outline-blue-200 "
          />
          Poll
        </div>
      </div>
    </div>
  );
};

export default AddPost;
