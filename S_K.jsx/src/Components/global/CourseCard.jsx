import { Calendar, GraduationCap, Heart, Star, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fa-IR");
  };
  console.log(123, course);

const [imageUrl, setImageUrl] = useState(
  course.imageAddress || "/programming.jpg"
);

useEffect(() => {
  if (!course.imageAddress) {
    setImageUrl("/programming.jpg");
    return;
  }

  const img = new Image();

  img.src = course.imageAddress;

  img.onload = () => {
    setImageUrl(course.imageAddress);
  };

  img.onerror = () => {
    setImageUrl("/assets/images/user.jfif");
  };
}, [course.imageAddress]);
  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

const cardBackground = {
  backgroundImage: `url(${imageUrl})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};
  return (
    <div
      className="relative w-full h-96 rounded-[40px] overflow-hidden shadow-lg border-5 border-white"
      style={cardBackground}
    >

      <div
        className="absolute rounded-full flex items-center justify-center z-30 cursor-pointer transition-all hover:scale-105"
        style={{
          top: "16px",
          right: "16px",
          width: "40px",
          height: "40px",
          background: "#90909066",
          backdropFilter: "blur(4px)",
        }}
      >
        <Heart
          size={20}
          color="white"
          fill={course.userIsLiked ? "red" : "none"}
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 p-4 text-white">
        <div className="text-right flex gap-3 flex-col">
          <div className="flex justify-between flex-row-reverse items-center">
            <h3 className="text-[20px] font-bold mb-1">{course.title}</h3>
            <div className="flex items-center gap-1">
              <span>{course.courseRate?.avg?.toFixed(2) || "0.00"}</span>
              <Star size={18} color="#FFD700" fill="#FFD700" />
              <span className="text-xs">({course.courseRate?.count || 0})</span>
            </div>
          </div>

          <div className="flex gap-3 flex-row-reverse">
            <div className="flex items-center gap-1">
              <span>
                {course.teacherName && course.teacherName !== "null null"
                  ? course.teacherName
                  : "نامشخص"}
              </span>
              <GraduationCap size={18} />
            </div>
            <div className="flex items-center gap-1">
              <div className="flex gap-1">
                <span>دانشجو</span>
                <span>{course.currentRegistrants || 0}</span>
              </div>
              <User size={18} />
            </div>
          </div>

          <div className="flex flex-row-reverse items-center gap-1">
            <span>شروع {formatDate(course.startTime)}</span>
            <Calendar size={18} />
          </div>

          <div
            className="flex justify-between items-center pt-3 mt-1"
            style={{ borderTop: "1px solid #DADADA1A" }}
          >
            <Link

              to={`/CourseDetail/${course.courseId}`}
              className="rounded-full flex justify-center items-center text-sm font-medium transition-all hover:scale-105 active:scale-95"
              style={{
                width: "120px",
                height: "32px",
                background: "transparent",
                border: "1px solid white",
                color: "white",
              }}
            >
              مشاهده دوره
            </Link>



            <div className="text-base font-bold flex gap-1 items-baseline">
              <span className="text-sm">تومان</span>
              <span>{formatPrice(course.cost)}</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 z-10"
        style={{
          height: "70%",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 40%, transparent 100%)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      ></div>
    </div>
  );
};

export default CourseCard;
