"use client";
import { addStory } from "@/lib/followingSideActions";
import { useUser } from "@clerk/nextjs";
import { Story, User } from "@prisma/client";
import { CldUploadWidget } from "next-cloudinary";
import Image from "next/image";
import { useOptimistic, useState, useTransition } from "react";

type StoryWithUser = Story & { user: User };

const StoryList = ({ stories }: { stories: StoryWithUser[] }) => {
  const [storyList, setStoryList] = useState(stories);
  const [img, setImg] = useState<any>();
  const [isPending, startTransition] = useTransition();

  const [optimisticStories, addOptimisticStory] = useOptimistic(
    storyList,
    (state, value: StoryWithUser[]) => [...state, ...value]
  );

  const { isSignedIn, user, isLoaded } = useUser();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    return <div>Sign in to view this page</div>;
  }

  const add = async () => {
    if (!img.secure_url) return;
    const newStory: StoryWithUser = {
      id: Math.random(),
      img: img.secure_url,
      createdAt: new Date(Date.now()),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      userId: user.id,
      user: {
        id: user.id,
        username: "Sending...",
        avatar: user.imageUrl || "/noAvatar.png",
        cover: "",
        desc: "",
        name: "",
        surname: "",
        city: "",
        work: "",
        school: "",
        website: "",
        createdAt: new Date(Date.now()),
      },
    };
    startTransition(async () => {
      addOptimisticStory([newStory]);
      try {
        const createdStory = await addStory(img.secure_url);
        if (createdStory) {
          setStoryList((prev) => [...prev, createdStory]);
          setImg("");
        }
      } catch {
        addOptimisticStory([]);
      }
    });
  };

  return (
    <>
      <CldUploadWidget
        uploadPreset="social"
        onSuccess={(result, { widget }) => {
          setImg(result.info);
          widget.close();
        }}
      >
        {({ open }) => {
          return (
            <div className="flex flex-col items-center gap-2 cursor-pointer relative">
              <Image
                src={img?.secure_url || "/add.png"}
                alt=""
                width={80}
                height={80}
                className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2 object-cover"
                onClick={() => open()}
              />
              {img ? (
                <form action={add}>
                  <button className="text-xs bg-blue-500 p-1 rounded-md text-white">
                    Send
                  </button>
                </form>
              ) : (
                <span className="font-medium">Add a story</span>
              )}

              {/* <div className="absolute text-6xl text-gray-200 top-2.5">+</div> */}
            </div>
          );
        }}
      </CldUploadWidget>

      {/* the circle img and storyName encapsulated. */}
      {optimisticStories.length
        ? optimisticStories.map((story) => (
            <div
              className="flex flex-col items-center gap-2 cursor-pointer"
              key={story.id}
            >
              <Image
                src={story.img || "/noAvatar.png"}
                alt=""
                width={80}
                height={80}
                className="w-20 h-20 rounded-full ring-2 border-blue-400 border-solid border-2"
              />
              <span className="font-medium">
                {story.user.name || story.user.username}
              </span>
            </div>
          ))
        : "No Story out there!"}
    </>
  );
};

export default StoryList;
