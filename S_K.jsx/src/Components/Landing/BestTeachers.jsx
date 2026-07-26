import React, { useEffect, useState } from "react";
import { MoveLeft, MoveRight } from "lucide-react";
import TeacherCard from "../global/BestTeacherCard";
import { GetTeachers } from "../../Services/GetTeachers";
import BestTeacherCard from "../global/BestTeacherCard";
import { useTranslation } from "react-i18next";

const BestTeachers = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(1);


  const [teachers, setTeachers] = useState([]);
  const [isLoadingTeacher, setIsLoadingTeacher] = useState(false);
  async function fetchTeachers() {
    try {
      setIsLoadingTeacher(true);
      const teachers = await GetTeachers();
      console.log(1, teachers);

      setTeachers(teachers);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingTeacher(false);
    }
  }

  useEffect(() => {
    fetchTeachers();
  }, []);


  const next = () => {
    setCurrentIndex((prev) =>
      prev === teachers.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? teachers.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-16 transition-colors duration-300 overflow-hidden">
      <div className="flex items-center justify-center flex-col gap-4 text-center">

        <div className="flex gap-2 items-center flex-wrap">

          <img className="w-2" src="/Polygon2.png" alt="" />
          <img className="w-4" src="/Polygon2.png" alt="" />

          <div className="text-[#4B4B4B] dark:text-gray-300 font-bold text-sm sm:text-base">
            {t("landing.sections.teachersTitle")}
          </div>

          <img className="w-2" src="/Polygon1.png" alt="" />
          <img className="w-4" src="/Polygon1.png" alt="" />

        </div>

        <div className="font-bold text-[20px] sm:text-[28px] text-black dark:text-white mb-10">
          {t("landing.sections.teachersHeading")}
        </div>

      </div>

      <div className="hidden md:flex gap-20 items-center justify-between px-4">
        {isLoadingTeacher ? (
          <>
            <div className="rounded-[40px]  bg-gray-300 animate-pulse w-full  h-90"></div>
            <div className="rounded-[40px]  bg-gray-300 animate-pulse  w-full h-90"></div>
            <div className="rounded-[40px]  bg-gray-300 animate-pulse  w-full h-90"></div>
            <div className="rounded-[40px]  bg-gray-300 animate-pulse  w-full h-90"></div>
          </>

        ) : (
          teachers.map((teacher, i) => (
            <BestTeacherCard
              key={teacher.id}
              teacher={teacher}
              active={i === currentIndex}
            />
          ))
        )}
      </div>

      <div className="md:hidden flex flex-col items-center gap-6 px-4">

        {teachers.slice(currentIndex, currentIndex + 2).map((teacher) => (
          <TeacherCard key={teacher.id} teacher={teacher} active />
        ))}

      </div>

      <div className="flex items-center justify-center mt-10 gap-8">


        <div className="flex gap-2">

          <button
            onClick={prev}
            className="w-10 h-10 border border-gray-300 dark:border-gray-700 text-black dark:text-white rounded-md flex items-center justify-center"
          >
            <MoveLeft size={18} />
          </button>

          <button
            onClick={next}
            className="w-10 h-10 bg-[#9B0EE1] text-white rounded-md flex items-center justify-center"
          >
            <MoveRight size={18} />
          </button>

        </div>

        <div className="flex gap-2">

          {teachers.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`rounded-full transition-all ${currentIndex === i
                ? "w-3 h-3 bg-[#9B0EE1]"
                : "w-3 h-3 bg-gray-300 dark:bg-gray-700"
                }`}
            />
          ))}

        </div>

      </div>

    </section >
  );
};

export default BestTeachers;