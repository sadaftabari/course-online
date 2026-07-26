import {
  Bookmark,
  BookOpen,
  Eye,
  FileText,
  GraduationCap,
  Heart,
  Home,
  LayoutGrid,
  LogOut,
  Moon,
  MoreVertical,
  Newspaper,
  Settings,
  User,
  Wallet,
} from "lucide-react";

import { Link, useOutletContext } from "react-router-dom";
import CommentsSection from "./global/CommentsSection";
import ReservationsTable from "./global/ReservationsTable";
import LatestCoursesTable from "./global/LatestCoursesTable";
import { useEffect, useState } from "react";
import { GrDashboard } from "react-icons/gr";
import { GetMyCourses } from "../../Services/GetMyCourses";
import { GetMyCoursesReserve } from "../../Services/GetMyCoursesReserve";
import { GetMyFavoriteNews } from "../../Services/GetMyFavoriteNews";
import { GetMyFavoriteCourses } from "../../Services/GetMyFavoriteCourses";
import { GetUserDetail } from "../../Services/GetUserDetail";
import { useDarkMode } from "../../Hooks/useDarkMode";

export default function DashboardHeader() {
  const [userData, setUserData] = useState({});
  const percent = userData?.profileCompletionPercentage || 0;
  const [isDark, setIsDark] = useDarkMode();
  const circumference = 289;

  const dashOffset = circumference - (percent / 100) * circumference;
  const [coursesCount, setCoursesCount] = useState(0);
  const [reserveCount, setReserveCount] = useState(0);
  const [favoriteNewsCount, setFavoriteNewsCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const { setPageTitle } = useOutletContext();

  useEffect(() => {
    const fetchUserDetail = async () => {
      try {
        const data = await GetUserDetail();
        console.log("User Data:", data);
        setUserData(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUserDetail();
  }, []);
  useEffect(() => {
  setPageTitle(" خوش اومدی");
}, [setPageTitle]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await GetMyCourses({
          PageNumber: 1,
          RowsOfPage: 100,
        });

        setCoursesCount(res.totalCount);
      } catch (err) {
        console.log(err);
      }
    };

    const fetchReserves = async () => {
      try {
        const res = await GetMyCoursesReserve();
        setReserveCount(res.length);
      } catch (err) {
        console.log(err);
      }
    };
    const fetchFavoriteNews = async () => {
      try {
        const res = await GetMyFavoriteNews();
        setFavoriteNewsCount(res.myFavoriteNews.length);
      } catch (err) {
        console.log(err);
      }
    };

    const fetchFavoriteCourses = async () => {
      try {
        const res = await GetMyFavoriteCourses();
        setFavoriteCount(res.favoriteCourseDto.length);
      } catch (err) {
        console.log(err);
      }
    };
    fetchCourses();
    fetchFavoriteNews();
    fetchReserves();
    fetchFavoriteCourses();
  }, []);

  const [openMenu, setOpenMenu] = useState(false);
  const profileMenuItems = [
    {
      title: "داشبورد",
      icon: <GrDashboard size={22} />,
      path: "/dashboard",
    },
    {
      title: "پروفایل",
      icon: <User size={22} />,
      path: "/dashboard/profile",
    },
    {
      title: "دوره های من",
      icon: <BookOpen size={22} />,
      path: "/dashboard/MyCourses",
    },
    {
      title: "رزرو های من",
      icon: <Bookmark size={22} />,
      path: "/dashboard/reserves",
    },
    {
      title: "دوره های مورد علاقه",
      icon: <Eye size={22} />,
      path: "/dashboard/favorite",
    },
    {
      title: "اخبار مورد علاقه",
      icon: <Newspaper size={22} />,
      path: "/dashboard/favoriteNews",
    },
    {
      title: "پیشنهادات",
      icon: <GraduationCap size={22} />,
      path: "/dashboard/suggestions",
    },
  ];

  const stats = [
    {
      title: "دوره ها",
      count: coursesCount,
      color: "#B620FF",
      icon: <BookOpen size={26} strokeWidth={1.8} />,
    },
    {
      title: "رزرو ها",
      count: reserveCount,
      color: "#274CFF",
      icon: <Wallet size={26} strokeWidth={1.8} />,
    },
    {
      title: "اخبار",
      count: favoriteNewsCount,
      color: "#3C8B85",
      icon: <Newspaper size={26} strokeWidth={1.8} />,
    },
    {
      title: "علاقه مندی ها",
      count: favoriteCount,
      color: "#FF2156",
      icon: <Heart size={26} strokeWidth={1.8} />,
    },
  ];

  const fullName = `${userData?.fName || ""} ${userData?.lName || ""}`.trim() || "کاربر";

  return (
    <div dir="rtl">
      {/* <div className="flex  flex-col-reverse md:flex-row items-center justify-between mb-6">
  
  <h1 className="text-2xl font-bold text-[#2D2D2D] dark:text-gray-100 transition-colors">
    خوش آمدی، {fullName} 👋
  </h1>

  <div className="flex items-center gap-3">

    <button
      onClick={() => setIsDark(!isDark)}
      className="text-2xl cursor-pointer transition-transform hover:scale-110"
      title={isDark ? "لایت مود" : "دارک مود"}
    >
      {isDark ? "☀️" : "🌙"}
    </button>

    <Link
      to="/"
      className="w-11 h-11 rounded-full border border-[#E5E5E5] dark:border-gray-700 bg-white dark:bg-[#1a1a1a] flex items-center justify-center text-[#B620FF] dark:text-[#C084FC] transition-colors"
    >
      <Home size={18} />
    </Link>

    <div className="flex items-center gap-3">

      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 overflow-hidden transition-colors">
        
        {userData.currentPictureAddress ? (
          <img
            src={userData.currentPictureAddress}
            alt={fullName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold">
            {fullName.charAt(0)}
          </div>
        )}
      </div>

      <div>
        <h3 className="font-bold text-[18px] text-[#2D2D2D] dark:text-gray-100 transition-colors">
          {fullName}
        </h3>
        <p className="text-sm text-[#7A7A7A] dark:text-gray-400 transition-colors">
          دانشجو
        </p>
      </div>

    </div>

  </div>
</div> */}

      <div className="flex flex-col md:flex-row gap-4">
        <div className=" flex-1/2 flex flex-col gap-4">
          <div className="grid grid-cols-2  md:flex justify-between gap-4 md:gap-0">
            {stats.map((item) => (
              <div
                key={item.title}
                className="
        bg-[#FAFAFA] dark:bg-[#111]
        rounded-3xl
        w-full
        md:w-37.5
        h-30
        md:h-33.75
        flex
        flex-col
        items-center
        justify-center
        transition-colors duration-300
      "
              >
                <div style={{ color: item.color }}>{item.icon}</div>

                <h3
                  className="mt-3 font-bold text-sm md:text-[16px]"
                  style={{ color: item.color }}
                >
                  {item.title}
                </h3>

                <p className="mt-2 text-[#4B4B4B] dark:text-gray-300 text-xs md:text-sm">
                  {item.count} مورد
                </p>
              </div>
            ))}
          </div>

          <ReservationsTable />

          <LatestCoursesTable />
        </div>
        <div className=" flex flex-1/2 flex-col gap-4">
          <div
            className="
  bg-[#FAFAFA] dark:bg-[#111]
  rounded-3xl
  px-4 md:px-6
  py-5
  flex
  flex-col-reverse
  md:flex-row
  items-center
  justify-between
  gap-4
  transition-colors duration-300
  "
          >
            <div className="flex flex-col items-center md:items-end">
              <h3 className="font-bold text-[#4B4B4B] dark:text-gray-200 text-[15px]">
                وضعیت حساب کاربری
              </h3>

              <p className="text-[#909090] dark:text-gray-400 text-xs mt-2">
                {percent === 100
                  ? "حساب کاربری تکمیل شده است"
                  : `${100 - percent}% تا تکمیل حساب`}
              </p>

              <Link
                to={"/dashboard/profile"}
                className="
      mt-4
      h-8
      px-4
      rounded-full
      border
      border-[#BEE3FF] dark:border-gray-700
      text-[#2D9CDB] dark:text-[#60A5FA]
      text-xs
      font-medium
      transition-colors
      "
              >
                ویرایش پروفایل
              </Link>
            </div>

            <div className="relative w-24 h-24 md:w-28 md:h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#E9E9E9"
                  className="dark:stroke-gray-700"
                  strokeWidth="10"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#3C8B85"
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[#3C8B85] dark:text-emerald-400 font-bold text-2xl md:text-3xl">
                  %{percent}
                </span>
              </div>
            </div>
          </div>

          <CommentsSection />
        </div>
      </div>
      {/* <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-3">
        <div className="bg-[#4D4D4D] rounded-t-[25px] rounded-b-[25px] h-18 flex flex-row-reverse items-center justify-around shadow-xl">
          <button className="text-gray-300">
            <Home size={24} />
          </button>

          <button className="text-gray-300">
            <Bookmark size={24} />
          </button>

          <button className="text-gray-300">
            <FileText size={24} />
          </button>

          <button className="flex flex-col items-center text-white">
            <LayoutGrid size={24} />
            <span className="w-1 h-1 bg-white rounded-full mt-1"></span>
          </button>

          <button className="text-gray-300">
            <MoreVertical size={24} />
          </button>
        </div>
      </div> */}

      <div
        onClick={() => setOpenMenu(false)}
        className={`
  md:hidden
  fixed
  inset-0
  bg-black/20
  z-40
  transition-all
  duration-300

  ${openMenu ? "opacity-100 visible" : "opacity-0 invisible"}
`}
      ></div>
      <div
        className={`
  md:hidden
  fixed
  top-5
  right-5
  z-50

  w-55

  bg-[#F5F5F5]

  rounded-[25px]

  p-5

  shadow-xl

  transition-all
  duration-300

  ${openMenu
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
          }
`}
      >
        <div className="space-y-5">
          {profileMenuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpenMenu(false)}
              className="
    w-full
    flex
    flex-row-reverse
    items-center
    justify-between
    text-[#4D4D4D]
    hover:text-[#B620FF]
    transition-colors
    "
            >
              {item.icon}

              <span>{item.title}</span>
            </Link>
          ))}

          <button
            className="
  w-full
  flex
  flex-row-reverse
  items-center
  justify-between
  text-[#FF2156]
  "
          >
            <LogOut size={22} />

            <span>خروج از حساب</span>
          </button>
        </div>
      </div>
    </div>
  );
}