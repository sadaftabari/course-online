import React, { useState, useEffect } from "react";
import { GetTopCoursesList } from "../../Services/GetTopCoursesList";
import CourseCardSkeleton from "../Skeletons/CourseCardSkeleton";
import CourseCard from "../global/CourseCard";
import { MoveLeft, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const BetterCourses = () => {
  const { t } = useTranslation();
  const [topCourseList, setTopCourseList] = useState([]);
  const [isLoadingTopCourses, setIsLoadingTopCourses] = useState(true);

  const [currentPage, setCurrentPage] = useState(0);
  const [coursesPerPage, setCoursesPerPage] = useState(4);
  const [isMobile, setIsMobile] = useState(false);

  async function fetchCourses() {
    try {
      setIsLoadingTopCourses(true);
      const courses = await GetTopCoursesList();
      setTopCourseList(Array.isArray(courses) ? courses : []);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingTopCourses(false);
    }
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      if (w < 640) {
        setIsMobile(true);
        setCoursesPerPage(4);
      } else if (w < 1024) {
        setIsMobile(false);
        setCoursesPerPage(3);
      } else {
        setIsMobile(false);
        setCoursesPerPage(4);
      }
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setCurrentPage(0);
  }, [coursesPerPage]);

  const totalPages = Math.ceil(topCourseList.length / coursesPerPage);

  const startIndex = currentPage * coursesPerPage;
  const endIndex = startIndex + coursesPerPage;

  const currentCourses = isMobile
    ? topCourseList.slice(0, 4)
    : topCourseList.slice(startIndex, endIndex);

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage((p) => p + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage((p) => p - 1);
  };

  return (
    <div className="relative flex flex-col items-center py-10 px-4 gap-8  transition-colors duration-300 ">

      <div className="flex flex-col items-center gap-4 text-center">

        <div className="flex gap-2 items-center flex-wrap">

          <img className="w-2" src="/Polygon2.png" alt="" />
          <img className="w-4" src="/Polygon2.png" alt="" />

          <div className="text-[#4B4B4B] dark:text-gray-300 font-bold text-sm sm:text-base">
            {t("landing.sections.coursesTitle")}
          </div>

          <img className="w-2" src="/Polygon1.png" alt="" />
          <img className="w-4" src="/Polygon1.png" alt="" />

        </div>

        <div className="font-bold text-[20px] sm:text-[28px] text-black dark:text-white text-center">
          {t("landing.sections.coursesHeading")}
        </div>

      </div>

      {isLoadingTopCourses ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl">
          <CourseCardSkeleton />
          <CourseCardSkeleton />
          <CourseCardSkeleton />
          <CourseCardSkeleton />
        </div>
      ) : (
        <>

          <div className="w-full flex justify-center">

            <div
              className={`grid gap-6 w-full ${isMobile
                  ? "grid-cols-1 max-w-105"
                  : coursesPerPage === 3
                    ? "grid-cols-3 max-w-275"
                    : "grid-cols-4 mx-auto"
                }`}
            >

              {currentCourses.map((course) => (
                <CourseCard key={course.courseId} course={course} />
              ))}

            </div>

          </div>

          {isMobile && topCourseList.length > 4 && (
            <button className="px-6 py-2 border-2 border-[#9B0EE1] text-[#9B0EE1] dark:text-[#C084FC] rounded-md hover:bg-[#9B0EE1] hover:text-white transition">
              بیشتر ببینید
            </button>
          )}

          {!isMobile && totalPages > 1 && (
            <div className="flex items-center justify-between w-full max-w-7xl mt-8 px-4 flex-row-reverse">


              <div className="flex gap-2">

                <button
                  onClick={handlePrev}
                  disabled={currentPage === 0}
                  className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 text-black dark:text-white disabled:opacity-40"
                >
                  <MoveLeft size={18} />
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentPage === totalPages - 1}
                  className="w-10 h-10 flex items-center justify-center rounded-md bg-[#9B0EE1] text-white disabled:opacity-40"
                >
                  <MoveRight size={18} />
                </button>

              </div>


              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`h-3 rounded-full transition-all ${currentPage === i
                        ? "w-8 bg-[#9B0EE1]"
                        : "w-3 bg-gray-300 dark:bg-gray-700"
                      }`}
                  />
                ))}
              </div>


              <Link
                to={"/Courses"}
                className="px-6 py-2 border-2 border-[#9B0EE1] text-[#9B0EE1] dark:text-[#C084FC] rounded-md hover:bg-[#9B0EE1] hover:text-white transition"
              >
                {t("landing.sections.coursesMore")}
              </Link>

            </div>
          )}

        </>
      )}

    </div>
  );
};

export default BetterCourses;