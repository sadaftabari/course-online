import React from "react";

const BestTeacherCard = ({ teacher, active }) => {
  return (
    
    <div className="relative">
        {active && (
        <img
          src="/Polygon.png"
          alt=""
          className="absolute bottom-0  left-1/2 -translate-x-1/2  scale-125 "
        />
      )}

      <div
        className={`relative z-10 overflow-hidden rounded-3xl bg-white duration-500 ${active ? "h-95" : "h-70 opacity-80"
          }`}
      >
        <img
          src={teacher?.pictureAddress?teacher.pictureAddress:"user.jfif"}
          alt={teacher.fullName}
          className="w-full h-full object-cover"
        />

        {active && (
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/40 p-5 text-center">
            <h3 className="text-white text-xl font-bold">
              {teacher.fullName}
            </h3>

            <p className="text-white/80 text-sm mt-1">
              {teacher.linkdinProfileLink
}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BestTeacherCard;