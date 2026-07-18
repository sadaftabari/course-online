import { Eye, Trash } from "lucide-react";
import React from "react";

export default function FavoriteCard() {
  return (
    <div>
      <div
        className="flex gap-40 items-center justify-center font-bold flex-row-reverse text-lg"
        style={{
          borderBottom: "5px solid",
          borderImageSource:
            "linear-gradient(90deg, #fff 0%, #FFC224 50%, #fff 100%)",
          borderImageSlice: 1,
        }}
      >
        <div>عنوان</div>
        <div>دسته بندی</div>
        <div>زمان انتشار</div>
        <div>نویسنده</div>
      </div>
      <div className="flex flex-row-reverse mt-5 items-center justify-between p-5 bg-gray-300 rounded-lg">
        <div className="w-7.5 aspect-square rounded-full bg-amber-400">
            <img src="" alt="" />
        </div>
        <div>آموزش Tailwind css</div>
        <div>دوره آموزشی</div>
        <div>۱۴۰۴/۰۳/۰۲ , ۱۶:۲۷</div>
        <div>۱۴۰۴/۰۳/۰۲ , ۱۶:۲۷</div>
        <div className="flex gap-2">
            <Eye color="gray" />
            <Trash color="gray" />
        </div>
      </div>
    </div>
  );
}
