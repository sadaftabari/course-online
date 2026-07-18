import React, { useState, useEffect } from "react";
import { GetMyFavoriteCourses } from "../../../Services/GetMyFavoriteCourses";

export default function LatestCoursesTable() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [expanded, setExpanded] = useState(false);
  const visibleCourses = expanded
    ? courses
    : courses.slice(0, visibleCount);
  useEffect(() => {
    fetchFavoriteCourses();
  }, []);

  const fetchFavoriteCourses = async () => {
    try {
      setLoading(true);
      const data = await GetMyFavoriteCourses();

      const formattedData = data.favoriteCourseDto.map(item => ({
        id: item.id,
        courseName: item.courseTitle,
        courseImage: item.imageAddress,
        teacherName: item.teacheName || "نامشخص",
        price: new Intl.NumberFormat('fa-IR').format(item.cost || 0) + " تومان",
      }));

      setCourses(formattedData);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error loading favorite courses:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        className="bg-[#FAFAFA] dark:bg-[#111] rounded-2xl p-5 w-full max-w-3xl font-sans shadow-sm border border-gray-100 dark:border-gray-800"
        dir="rtl"
      >
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3E8D88]"></div>
          <span className="mr-2 text-gray-500">در حال بارگذاری...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="bg-[#FAFAFA] rounded-2xl p-5 w-full max-w-3xl font-sans shadow-sm border border-gray-100"
        dir="rtl"
      >
        <div className="text-center py-8">
          <p className="text-red-500 mb-3">خطا: {error}</p>
          <button
            onClick={fetchFavoriteCourses}
            className="px-4 py-2 bg-[#3E8D88] text-white rounded-lg text-sm"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-[#FAFAFA] dark:bg-[#111] rounded-2xl md:p-5 w-full max-w-3xl font-sans shadow-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300"
      dir="rtl"
    >
      <div className="flex justify-between items-center mb-5">
        <span className="text-[#B620FF] dark:text-[#C084FC] font-bold text-base">
          جدیدترین دوره ها
        </span>

        {courses.length > 4 && (
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="text-[#2D9CDB] dark:text-[#60A5FA] text-sm hover:underline transition"
            >
              {expanded ? "بستن" : "مشاهده بیشتر"}
            </button>
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-black dark:text-gray-200 bg-gray-200 dark:bg-[#1A1A1A] border-b border-gray-200 dark:border-gray-700 text-sm font-medium">
              <th className="text-center pb-3 font-normal w-1/3">عکس و نام دوره</th>
              <th className="text-center pb-3 font-normal w-1/3">نام استاد</th>
              <th className="text-center pb-3 font-normal w-1/3">قیمت</th>
            </tr>
          </thead>

          <tbody>
            {visibleCourses.length > 0 ? (
              visibleCourses.map((item, index) => (
                <tr
                  key={item.id || index}
                  className="border-t border-gray-100 dark:border-gray-800"
                >
                  <td className="py-4  w-1/3 text-center">
                    <div className="flex items-center gap-3">
                      <img
                          src={item.courseImage || "/programming.jpg"}
                        alt={item.courseName}
                        className="w-1/2 h-10 rounded-lg object-cover bg-gray-200 dark:bg-gray-700"
                      />
                      <span className="text-gray-800 w-1/2 dark:text-gray-100 font-medium text-[10px] md:text-[13px]">
                        {item.courseName}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 text-gray-700 dark:text-gray-300  w-1/3 text-center">
                    {item.teacherName}
                  </td>

                  <td className="py-4 text-gray-800 dark:text-gray-100 font-medium  w-1/3 text-center">
                    {item.price}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="py-8 text-center text-gray-500 dark:text-gray-400"
                >
                  هیچ دوره‌ای یافت نشد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}