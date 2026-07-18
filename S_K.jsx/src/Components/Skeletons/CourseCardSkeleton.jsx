import React from "react";

const CourseCardSkeleton = () => {
  return (
    <div className="relative  h-96 rounded-[40px] overflow-hidden bg-gray-300 animate-pulse">
      <div
        className="absolute rounded-full z-30 bg-gray-400"
        style={{
          top: "16px",
          right: "16px",
          width: "40px",
          height: "40px",
        }}
      ></div>

      <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
        <div className="text-right flex gap-3 flex-col">
          <div className="flex justify-between flex-row-reverse items-center">
            <div className="w-32 h-6 bg-gray-400 rounded-lg"></div>
            <div className="w-12 h-5 bg-gray-400 rounded"></div>
          </div>

          <div className="flex gap-3 flex-row-reverse">
            <div className="w-28 h-5 bg-gray-400 rounded"></div>
            <div className="w-20 h-5 bg-gray-400 rounded"></div>
          </div>

          <div className="w-36 h-5 bg-gray-400 rounded"></div>

          <div className="flex justify-between items-center pt-3 mt-1 border-t border-white/20">
            <div className="w-30 h-8 bg-gray-400 rounded-full"></div>
            <div className="flex gap-1">
              <div className="w-12 h-5 bg-gray-400 rounded"></div>
              <div className="w-20 h-5 bg-gray-400 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 z-10"
        style={{
          height: "70%",
          background: "linear-gradient(to top, rgba(0,0,0,0.2) 0%, transparent 100%)",
        }}
      ></div>
    </div>
  );
};

export default CourseCardSkeleton;