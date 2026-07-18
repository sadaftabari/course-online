import { Download, Eye, Trash2 } from 'lucide-react';
import React from 'react'
import moment from "moment-jalaali";

const FavoriCoursetCard = ({ favoriteCourse, onViewDetails, onDelete }) => {
    const formatDate = (dateString) => {
        if (!dateString) return "نامشخص";
        const date = new Date(dateString);
        return moment(date).format('jYYYY/jMM/jDD');
    };
   return (
  <div className="">
    {/* Desktop */}
    <div className="hidden md:flex flex-row-reverse justify-end items-center h-[88px] border-b border-[#F2F2F2] dark:border-gray-700 px-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-gray-100">
      
      <div className="w-24 flex flex-row-reverse items-center justify-center gap-3">
        <button
          onClick={onDelete}
          className="text-[#FF4D6D] hover:opacity-80 transition-colors"
          title="حذف"
        >
          <Trash2 size={18} />
        </button>

        <button
          className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
          title="دانلود"
        >
          <Download size={18} />
        </button>

        <button
          onClick={() => onViewDetails(favoriteCourse)}
          className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
          title="مشاهده"
        >
          <Eye size={18} />
        </button>
      </div>

      <div className="flex-1 text-center">
        <span className="px-4 py-1.5 rounded-full border border-[#CBE5E2] dark:border-gray-600 text-[#3E8D88] dark:text-[#5BAFAA] text-xs bg-[#F5FBF9] dark:bg-gray-800">
          {favoriteCourse.level || "عمومی"}
        </span>
      </div>

      <div className="flex-1 text-center font-medium">
        {new Intl.NumberFormat("fa-IR").format(favoriteCourse.cost || 0)} تومان
      </div>

      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {formatDate(favoriteCourse.endDate || favoriteCourse.lastUpdate)}
      </div>

      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {formatDate(favoriteCourse.startDate || favoriteCourse.lastUpdate)}
      </div>

      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {favoriteCourse.teacheName || "نامشخص"}
      </div>

      <div className="flex-1 text-left pl-4">
        <div className="flex items-center justify-start gap-3">
          {favoriteCourse.imageAddress ? (
            <img
              src={favoriteCourse.imageAddress}
              alt={favoriteCourse.courseTitle}
              className="w-[68px] h-[42px] rounded-lg object-cover"
            />
          ) : (
            <div className="w-[68px] h-[42px] rounded-lg bg-gradient-to-br from-[#3E8D88] to-[#5BAFAA]" />
          )}

          <span className="font-semibold text-gray-900 dark:text-white">
            {favoriteCourse.courseTitle}
          </span>
        </div>
      </div>
    </div>

    {/* Mobile */}
    <div className="md:hidden flex justify-between h-30 items-center border-b border-[#F2F2F2] dark:border-gray-700 px-1 md:px-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-gray-100">

      <div>
        <div className="flex items-center justify-start gap-3">
          {favoriteCourse.imageAddress ? (
            <img
              src={favoriteCourse.imageAddress}
              alt={favoriteCourse.courseTitle}
              className="w-[68px] h-[42px] rounded-lg object-cover"
            />
          ) : (
            <div className="w-17 h-[77px] md:h-[42px] rounded-lg bg-gradient-to-br from-[#3E8D88] to-[#5BAFAA]" />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 flex-1 min-w-0">
        <h1 className="text-gray-900 dark:text-white">
          {favoriteCourse.courseTitle}
        </h1>

        <h1 className="text-gray-700 dark:text-gray-300">
          {favoriteCourse?.course?.teacher?.fName}{" "}
          {favoriteCourse?.course?.teacher?.lName}
        </h1>

        <span className="px-4 py-1.5 rounded-full border border-[#CBE5E2] dark:border-gray-600 text-[#3E8D88] dark:text-[#5BAFAA] text-xs bg-[#F5FBF9] dark:bg-gray-800 w-fit">
          {favoriteCourse.level || "عمومی"}
        </span>
      </div>

      <div className="flex flex-row-reverse items-center justify-center gap-3">
        <button
          onClick={onDelete}
          className="text-[#FF4D6D] hover:opacity-80 transition-colors"
          title="حذف"
        >
          <Trash2 size={18} />
        </button>

        <button
          className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
          title="دانلود"
        >
          <Download size={18} />
        </button>

        <button
          onClick={() => onViewDetails(favoriteCourse)}
          className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
          title="مشاهده"
        >
          <Eye size={18} />
        </button>
      </div>
    </div>
  </div>
);

}

export default FavoriCoursetCard