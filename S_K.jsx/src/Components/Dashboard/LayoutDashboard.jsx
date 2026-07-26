import {
  BookOpen,
  Bookmark,
  Calendar,
  Eye,
  GraduationCap,
  Home,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  Newspaper,
  Settings,
  User,
  User2,
  X,
} from "lucide-react";
import { GrDashboard } from "react-icons/gr";
import { NavLink, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDarkMode } from "../../Hooks/useDarkMode";
import { useGetMyNoSeenAlerts } from "../../Hooks/useGetMyNoSeenAlerts";
import { useGetUserDetail } from "../../Hooks/useGetUserDetail";


export default function LayoutDashboard() {
  const {
    data: userData,
    isLoading: userDataLoading,
    isError: userDataisError,
    error: userDataError,
    refetch: refetchUserData,
  } = useGetUserDetail();

  const fullName = `${userData?.fName || ""} ${userData?.lName || ""}`.trim() || "کاربر";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useDarkMode();
  const [pageTitle, setPageTitle] = useState(" ");

  const {
    data: noSeenAlerts,
    isLoading: alertsLoading,
    isError: alertsIsError,
  } = useGetMyNoSeenAlerts();

  const menuItems = [
    {
      title: "داشبورد",
      icon: <GrDashboard size={18} />,
      path: "/dashboard",
    },
    {
      title: "پروفایل",
      icon: <User size={18} />,
      path: "/dashboard/profile",
    },
    {
      title: "دوره های من",
      icon: <BookOpen size={18} />,
      path: "/dashboard/MyCourses",
    },
    {
      title: "رزرو های من",
      icon: <Bookmark size={18} />,
      path: "/dashboard/reserves",
    },
    {
      title: "دوره های مورد علاقه",
      icon: <Eye size={18} />,
      path: "/dashboard/favorite",
    },
    {
      title: "اخبار مورد علاقه",
      icon: <Newspaper size={18} />,
      path: "/dashboard/favoriteNews",
    },
    {
      title: "  تیکت ها",
      icon: <MessageCircle size={18} />,
      path: "/dashboard/MyTicketList",
    },
    {
      title: "  نوتیفیکیشن ها",
      icon: <MessageCircle size={18} />,
      path: "/dashboard/NotificationsList",
      badge: noSeenAlerts?.length || 0,
    },
    {
      title: "  تکالیف من ",
      icon: <MessageCircle size={18} />,
      path: "/dashboard/homeworklist",
    },
    {
      title: "  اکانت های من ",
      icon: <User2 size={18} />,
      path: "/dashboard/MyAccounts",
    },
     {
      title: "   تقویم من ",
      icon: <Calendar size={18} />,
      path: "/dashboard/MyScheduleCalendar",
    },
  ];

  // حالت لودینگ کلی داشبورد تا وقتی اطلاعات کاربر آماده بشه
  if (userDataLoading) {
    return (
      <div className="bg-[#4D4D4D] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B620FF] mx-auto"></div>
          <p className="mt-4 text-white">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  // حالت خطا در گرفتن اطلاعات کاربر
  if (userDataisError) {
    return (
      <div className="bg-[#4D4D4D] min-h-screen flex items-center justify-center px-4">
        <div className="text-center bg-white dark:bg-[#1A1A1A] rounded-3xl p-8 max-w-sm w-full">
          <p className="text-red-500 font-medium mb-4">
            {userDataError?.message || "خطا در دریافت اطلاعات کاربر"}
          </p>
          <button
            onClick={() => refetchUserData?.()}
            className="px-4 py-2 bg-[#B620FF] hover:bg-[#9B0EE1] text-white rounded-xl transition-colors"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#4D4D4D] min-h-screen md:p-4">
      <div className="bg-[#ECECEC] dark:bg-gray-900 rounded-[30px] min-h-[95vh] flex flex-col md:flex-row-reverse overflow-x-hidden overflow-y-auto">
        <div className="md:hidden flex items-center justify-between bg-[#4D4D4D] p-4 text-white">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg hover:bg-white/10"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <img src="/Logo2133.png" alt="logo" className="h-10" />
        </div>

        <div className={`${isMenuOpen ? "block" : "hidden"} md:block w-full md:w-65 bg-[#4D4D4D] text-white p-6`}>
          <div className="hidden md:flex items-center justify-end gap-2 mb-12">
            <img src="/Logo2133.png" alt="" />
          </div>

          <div className="space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `relative flex flex-row-reverse items-center gap-3 py-3 px-4 transition-all rounded-xl
                  ${isActive
                    ? "text-white font-bold bg-white/10"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#ffffff] rounded-l-full"></span>
                    )}

                    {item.icon}
                    <span>{item.title}</span>
                    {item.badge > 0 && (
                      <span className="bg-red-500 text-white text-xs min-w-5 h-5 flex items-center justify-center rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="mt-20 space-y-2">
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
              className="w-full flex flex-row-reverse items-center gap-3 p-3 text-gray-200 hover:bg-white/10 rounded-xl"
            >
              <LogOut size={18} />
              خروج از حساب
            </button>
          </div>
        </div>

        <div className="flex flex-col flex-1 min-h-0 p-4 md:p-6 overflow-y-auto container m-auto">

          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col justify-between ">
            <div className="flex  flex-col md:flex-row items-center justify-between mb-6 ">

              <div className="flex flex-row-reverse items-center gap-3">

                <button
                  onClick={() => setIsDark(!isDark)}
                  className="text-2xl cursor-pointer transition-transform hover:scale-110 w-13 h-13"
                  title={isDark ? "لایت مود" : "دارک مود"}
                >
                    <img
 
  src={isDark ? "/DarkMode.png" : "/lightMood.png"}
  alt="theme"
/>
                </button>

                <Link
                  to="/"
                  className="w-11 h-11 rounded-full border border-[#E5E5E5] dark:border-gray-700 bg-white dark:bg-[#1a1a1a] flex items-center justify-center text-[#B620FF] dark:text-[#C084FC] transition-colors"
                >
                  <Home size={18} />
                </Link>

                <div className="flex items-center gap-3">

                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 overflow-hidden transition-colors">

                    {userData?.currentPictureAddress ? (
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
              <h1 className="text-2xl font-bold text-[#2D2D2D] dark:text-gray-100 transition-colors">
                {pageTitle}
              </h1>

            </div>

            <Outlet className="mt-9" context={{ setPageTitle }} />
          </div>
        </div>
      </div>
    </div>
  );
}