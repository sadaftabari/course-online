import { Eye, GraduationCap, PenTool, Users } from "lucide-react";
import { Link } from "react-router-dom";

const RelatedCourses = ({ course }) => {


  console.log(33333333,course);
  
  const imageUrl = course.imageAddress
    ? `${course.imageAddress}`
    : "/programming.jpg";

  return (
    <div
      className="
        bg-white
        dark:bg-[#1a1a1a]
        rounded-4xl
        p-4
        shadow-[0px_0px_40px_0px_#48076814]
        dark:shadow-[0px_0px_40px_0px_#00000040]
        flex
        flex-col
        md:flex-row-reverse
        gap-4
        items-center
      "
      
    >
      {/* Image */}
      <div className="w-35 h-35 rounded-[28px] overflow-hidden shrink-0 bg-gray-300 dark:bg-gray-700">
        <div className="w-full h-full bg-[#D9D9D9] dark:bg-gray-800" style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}/>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-2 justify-between h-35 text-right text-sm font-normal">
        <div>
          <h3 className="font-bold text-[16px] text-[#2F2F2F] dark:text-gray-200">
            {course.title}
          </h3>

          <div className="flex flex-col items-center mt-4 text-[#4B4B4B] dark:text-gray-400">
            
            {/* Teacher */}
            <div className="flex flex-row-reverse items-center gap-1">
              <GraduationCap size={16} />
              <span className="text-[11px]">استاد پورمرادی</span>
            </div>

            {/* Capacity */}
            <div className="flex flex-row-reverse items-center gap-1">
              <Users size={18} />
              <span className="text-[11px]">
                ظرفیت دوره{" "}
                <span>{(course.capacity || 0).toLocaleString("fa-IR")}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Button */}
        <Link
          to={`/course/${course.courseId}`}
          className="
            w-full
            h-10
            rounded-full
            border-2
            border-[#C026FF]
            dark:border-[#d07cff]
            text-[#C026FF]
            dark:text-[#d07cff]
            font-bold
            text-lg
            hover:bg-[#C026FF]
            dark:hover:bg-[#d07cff]
            hover:text-white
            transition-all
            flex
            items-center
            justify-center
          "
        >
          بیشتر بخوانید
        </Link>
      </div>
    </div>
  );
};

export default RelatedCourses;