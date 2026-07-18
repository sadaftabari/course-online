import React, { useEffect, useState } from "react";
import { GetTeachers } from "../../Services/GetTeachers";
import TeachersCard from "./TeachersCard";
import TeachersCardSkeleton from "./TeachersCardSkeleton";

const Teacher = () => {
  const [teachers, setTeachers] = useState([]);
  const [isLoadingTeacher, setIsLoadingTeacher] = useState(false);
  const [openTeacher, setOpenTeacher] = useState(null);

  async function fetchTeachers() {
    try {
      setIsLoadingTeacher(true);
      const teachers = await GetTeachers();
      console.log(21,teachers);
      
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

  return (
    <div className=" transition-colors duration-300">
      <div className="relative">
        <img
          src="/courselist/triangle.png"
          alt=""
          className="absolute left-0 top-2/3"
        />

        <div className="container mx-auto relative">
          {/* header */}
          <div>
            <div className="flex justify-center items-center gap-2 mb-14">
              <p className="text-[#4B4B4B] dark:text-gray-400 text-[14px]">
                با هر استاد ، یک موفقیت
              </p>
            </div>

            <h1 className="w-full text-center font-bold text-2xl mt-2 mb-6 text-[#1F1F1F] dark:text-white">
              با برترین استادان جهان آشنا شو
            </h1>
          </div>

          {/* grid */}
          <div className="grid grid-cols-3 gap-6">
            {isLoadingTeacher ? (
              <>
                <TeachersCardSkeleton />
                <TeachersCardSkeleton />
                <TeachersCardSkeleton />
              </>
            ) : (
              teachers.map((teacher) => (
                <TeachersCard
                  key={teacher.teacherId}
                  Teacher={teacher}
                  setOpenTeacher={setOpenTeacher}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {openTeacher && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 w-[400px] relative transition-colors">

            <button
              onClick={() => setOpenTeacher(null)}
              className="absolute top-3 left-3 text-red-500"
            >
              ✕
            </button>

            <img
              src={openTeacher?.pictureAddress || "/user.jfif"}
              className="w-24 h-24 rounded-full mx-auto object-cover"
            />

            <h2 className="text-center font-bold mt-4 text-[#1F1F1F] dark:text-white">
              {openTeacher.fullName}
            </h2>

            <p className="text-center text-gray-500 dark:text-gray-400 mt-2">
              {openTeacher?.linkdinProfileLink || "ادرس لینکدین وارد نشده"}
            </p>

            <p className="text-sm mt-4 text-center text-[#1F1F1F] dark:text-gray-300">
              تعداد دوره ها: {openTeacher.courseCounts || 0}
            </p>

          </div>
        </div>
      )}
    </div>
  );
};

export default Teacher;