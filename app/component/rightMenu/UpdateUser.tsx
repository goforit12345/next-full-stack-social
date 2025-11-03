"use client";
import { updateProfile } from "@/lib/followingSideActions";
import { User } from "@prisma/client";
import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import { CldUploadWidget } from "next-cloudinary";
import { useRouter } from "next/navigation";
import UpdateButton from "./UpdateButton";

const initialState = { success: false, message: "", error: false };

const UpdateUser = ({ user }: { user: User }) => {
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset"; // 或 'auto', 'visible'
    }

    // 清理函数：在组件卸载或 open 变化前执行;
    //这个清理函数很重要，因为如果组件卸载，document不会进入else块，从而再回到页面会无法scroll。
    //所以在思考useEffect时，要考虑到语块逻辑和组件卸载。
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <div className="cursor-pointer">
      <span
        onClick={() => {
          setOpen(true);
        }}
      >
        Update
      </span>
      {open && (
        <div className="fixed inset-0 bg-black/65 flex items-center justify-center z-10">
          {/* FORM */}
          <Form user={user} handleClose={handleClose} />
        </div>
      )}
    </div>
  );
};

const Form = ({
  user,
  handleClose,
}: {
  user: User;
  handleClose: () => void;
}) => {
  const [cover, setCover] = useState<any>(false);
  const router = useRouter();

  const [state, formAction] = useActionState(updateProfile, initialState);

  useEffect(() => {
    state.success && router.refresh();
  }, [state.success]);

  return (
    <form
      action={(formData) =>
        formAction({ formData, cover: cover?.secure_url || user.cover })
      }
      className="p-12 bg-white rounded-lg shadow-md flex flex-col gap-2 w-full md:w-1/2 xl:w-1/3 relative"
    >
      <h1 className="text-gray-700 text-xl font-medium">Update Profile</h1>
      <div className="mt-4 text-xs text-gray-500">
        Use the navbar profile to change the avatar or username.
      </div>
      {/* COVER-PIC UPLOAD */}

      <CldUploadWidget
        uploadPreset="social"
        onSuccess={(result) => setCover(result.info)}
      >
        {({ open }) => {
          return (
            <div className="flex flex-col gap-2" onClick={() => open()}>
              <label htmlFor="">Cover Picture</label>
              <div className="flex items-center gap-2 cursor-pointer justify-between">
                <Image
                  src={user.cover || "/noAvatar.png"}
                  alt=""
                  width={48}
                  height={32}
                  className="w-12 h-8 rounded-md object-cover"
                />
                <span className="underline">Change</span>
              </div>
            </div>
          );
        }}
      </CldUploadWidget>

      {/* INPUT */}
      <div className="flex flex-wrap justify-between gap-2 xl:gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="">First Name</label>
          <input
            name="name"
            type="text"
            placeholder={user.name || "name"}
            defaultValue={user.name || "name"}
            className="ring-1 ring-gray-300 p-2 rounded-md text-sm"
          />
        </div>
        {/* INPUT */}
        <div className="flex flex-col gap-2">
          <label htmlFor="">Surname</label>
          <input
            name="surname"
            type="text"
            placeholder={user.surname || "surname"}
            defaultValue={user.surname || "surname"}
            className="ring-1 ring-gray-300 p-2 rounded-md text-sm"
          />
        </div>
        {/* INPUT */}
        <div className="flex flex-col gap-2">
          <label htmlFor="">Description</label>
          <input
            name="desc"
            type="text"
            placeholder={user.desc || "description"}
            defaultValue={user.desc || "description"}
            className="ring-1 ring-gray-300 p-2 rounded-md text-sm"
          />
        </div>
        {/* INPUT */}
        <div className="flex flex-col gap-2">
          <label htmlFor="">City</label>
          <input
            name="city"
            type="text"
            placeholder={user.city || "city"}
            defaultValue={user.city || "city"}
            className="ring-1 ring-gray-300 p-2 rounded-md text-sm"
          />
        </div>
        {/* INPUT */}
        <div className="flex flex-col gap-2">
          <label htmlFor="">Work</label>
          <input
            name="work"
            type="text"
            placeholder={user.work || "work"}
            defaultValue={user.work || "work"}
            className="ring-1 ring-gray-300 p-2 rounded-md text-sm"
          />
        </div>
        {/* INPUT */}
        <div className="flex flex-col gap-2">
          <label htmlFor="">Website</label>
          <input
            name="website"
            type="text"
            placeholder={user.website || "website"}
            defaultValue={user.website || "website"}
            className="ring-1 ring-gray-300 p-2 rounded-md text-sm"
          />
        </div>
      </div>
      <UpdateButton />
      {state.success && (
        <span className="text-green-500">Profile has been updated!</span>
      )}
      {state.error && (
        <span className="text-red-500">Something went wrong!</span>
      )}
      <div
        className="absolute right-2 top-2 text-base"
        onClick={() => handleClose()}
      >
        X
      </div>
    </form>
  );
};

export default UpdateUser;
