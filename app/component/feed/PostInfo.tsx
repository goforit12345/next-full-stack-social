"use client";

import { deletePost } from "@/lib/followingSideActions";
import Image from "next/image";
import { useState } from "react";

const PostInfo = ({ postId }: { postId: number }) => {
  const [open, setOpen] = useState(false);

  const deletePostWithId = deletePost.bind(null, postId);
  return (
    <div className="relative">
      <Image
        className="cursor-pointer"
        src="/more.png"
        width={16}
        height={16}
        alt=""
        onClick={() => setOpen((prev) => !prev)}
      />
      {open && (
        <div className="absolute top-4 right-0 bg-white p-4 rounded-lg flex flex-col gap-2 text-xs shadow-lg z-20 whitespace-nowrap cursor-pointer">
          <span className="cursor-pointer">View</span>
          <span className="cursor-pointer">Re-post</span>
          <form action={deletePostWithId}>
            <button className="text-red-500 cursor-pointer hover:bg-gray-500 hover:text-white">
              Delete
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PostInfo;
