import Image from "next/image";

const Ad = ({ adSize }: { adSize: "sm" | "md" | "lg" }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md text-sm text-gray-500">
      {/* TOP */}
      <div className="flex items-center justify-between font-medium">
        <span>Sponsored Ads</span>
        <Image src="/more.png" alt="" width={16} height={16} className="" />
      </div>
      {/* BOTTOM */}
      <div
        className={`flex flex-col mt-4 ${adSize === "sm" ? "gap-2" : "gap-4"}`}
      >
        <div
          className={`relative w-full ${
            adSize === "sm" ? "h-24" : adSize === "md" ? "h-36" : "h-48"
          }`}
        >
          <Image
            src="https://images.pexels.com/photos/34353935/pexels-photo-34353935.jpeg"
            alt=""
            fill
            className="rounded-lg object-cover"
            sizes="22vw"
          />
        </div>
        <div className="flex gap-4 items-center">
          <Image
            src="https://images.pexels.com/photos/34353935/pexels-photo-34353935.jpeg"
            alt=""
            className="w-6 h-6 rounded-full object-cover"
            width={24}
            height={24}
          />
          <span className="font-medium text-blue-500">Luxurious Cars</span>
        </div>
        {adSize === "sm" ? (
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint
            numquam ipsa magni enim tempore qui illum modi iusto.
          </p>
        ) : (
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint
            numquam ipsa magni enim tempore qui illum modi iusto. Temporibus
            debitis laudantium reiciendis sunt, expedita perferendis consectetur
            quas modi libero eius!
          </p>
        )}
        <button className="w-full rounded-lg bg-slate-200 py-2">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Ad;
