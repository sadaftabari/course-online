import { Link } from "react-router-dom";

const TeachersCard = ({ Teacher, setOpenTeacher }) => {
  return (
    <div
      className="
        w-65 h-32.5 rounded-[28px] flex items-center justify-between px-4 shadow-sm
        bg-white dark:bg-[#1a1a1a]
        border border-[#EAEAEA] dark:border-gray-700
        transition-colors duration-300
      "
    >
      <div className="flex flex-col items-end text-right">
        <h3 className="text-[#3F3F46] dark:text-gray-100 font-bold text-[20px] leading-7">
          {Teacher?.fullName ? Teacher.fullName : "نامشخص"}
        </h3>

        <p className="text-[#707070] dark:text-gray-400 font-semibold text-[14px] mt-1">
          {Teacher.role}
        </p>

        <button
          onClick={() => setOpenTeacher(Teacher)}
          className="
            mt-3 border rounded-full px-4 py-1 text-sm font-medium transition
            border-[#BEE3FF] text-[#2D9CDB] hover:bg-[#EAF5FF]
            dark:border-gray-600 dark:text-blue-400 dark:hover:bg-gray-800
          "
        >
          پروفایل استاد
        </button>
      </div>

      <img
        src={Teacher?.pictureAddress ? Teacher.pictureAddress : "/user.jfif"}
        alt={Teacher.fullName}
        className="w-20 h-20 rounded-full object-cover shrink-0"
      />
    </div>
  );
};

export default TeachersCard;