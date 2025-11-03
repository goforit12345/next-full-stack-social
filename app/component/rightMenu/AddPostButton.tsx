"use client";

import { useFormStatus } from "react-dom";

const AddPostButton = () => {
  const { pending } = useFormStatus();
  return (
    <div className="flex items-end">
      <button
        disabled={pending}
        className="text-white bg-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed p-1 rounded-md"
      >
        {pending ? "Sending..." : "Send"}
      </button>
    </div>
  );
};

export default AddPostButton;
