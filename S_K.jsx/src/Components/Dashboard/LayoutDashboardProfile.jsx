import { Home, Image, Key, Layout, Link2, Mail, MapPin, Moon, Phone, User, UserCircle2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useOutletContext } from 'react-router-dom'
import { GetUserDetail } from '../../Services/GetUserDetail'

export const LayoutDashboardProfile = () => {
  const [profileStep, setProfileStep] = useState(1)
  const [userData, setUserData] = useState({})
  const userId = localStorage.getItem("userId");
  const fullName = `${userData?.fName || ""} ${userData?.lName || ""}`.trim() || "کاربر";
  const { setPageTitle } = useOutletContext();
  const [loading, setLoading] = useState(true);
  const fetchUserDetail = async () => {
    console.log(99, userData);

    try {
      setLoading(true);
      const data = await GetUserDetail();

      console.log(88888888, data);

      setUserData(data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUserDetail();
  }, []);

  useEffect(() => {
    setPageTitle("پروفایل من");
  }, [setPageTitle]);
  return (
    <div>





      <div className='flex flex-col md:flex-row rounded-4xl shadow-[0px_0px_20px_0px_#4B4B4B0A] overflow-hidden'>

        <div className="bg-white dark:bg-gray-800 md:w-4/5 shadow-[0px_0px_20px_0px_#4B4B4B0A] dark:shadow-none md:rounded-l-4xl md:rounded-r-none  p-3 md:p-4 rounded-4xl w-full">

          <div className="py-3 px-3 md:py-5 md:px-6 bg-[#F5F5F5] dark:bg-gray-700 rounded-t-2xl text-[#909090] dark:text-gray-300">

            <nav className="flex flex-row-reverse items-center gap-2 md:gap-5 overflow-x-auto pb-1">

              <button
                onClick={() => setProfileStep(1)}
                className={`flex flex-row-reverse items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-xl transition-all whitespace-nowrap text-[11px] md:text-sm flex-shrink-0 ${profileStep === 1
                  ? "bg-white dark:bg-gray-800 text-black dark:text-white shadow-md"
                  : "text-[#909090] dark:text-gray-300"
                  }`}
              >
                {profileStep === 1 && <User size={16} className="md:w-[18px] md:h-[18px]" />}
                <span>اطلاعات شخصی</span>
              </button>

              <button
                onClick={() => setProfileStep(2)}
                className={`flex flex-row-reverse items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-xl transition-all whitespace-nowrap text-[11px] md:text-sm flex-shrink-0 ${profileStep === 2
                  ? "bg-white dark:bg-gray-800 text-black dark:text-white shadow-md"
                  : "text-[#909090] dark:text-gray-300"
                  }`}
              >
                {profileStep === 2 && <Image size={16} className="md:w-[18px] md:h-[18px]" />}
                <span>عکس پروفایل</span>
              </button>

              <button
                onClick={() => setProfileStep(3)}
                className={`flex flex-row-reverse items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-xl transition-all whitespace-nowrap text-[11px] md:text-sm flex-shrink-0 ${profileStep === 3
                  ? "bg-white dark:bg-gray-800 text-black dark:text-white shadow-md"
                  : "text-[#909090] dark:text-gray-300"
                  }`}
              >
                {profileStep === 3 && <MapPin size={16} className="md:w-[18px] md:h-[18px]" />}
                <span>آدرس سکونت</span>
              </button>

              <button
                onClick={() => setProfileStep(4)}
                className={`flex flex-row-reverse items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-xl transition-all whitespace-nowrap text-[11px] md:text-sm flex-shrink-0 ${profileStep === 4
                  ? "bg-white dark:bg-gray-800 text-black dark:text-white shadow-md"
                  : "text-[#909090] dark:text-gray-300"
                  }`}
              >
                {profileStep === 4 && <Link2 size={16} className="md:w-[18px] md:h-[18px]" />}
                <span>لینک‌ها</span>
              </button>
              <button
                onClick={() => setProfileStep(5)}
                className={`flex flex-row-reverse items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-xl transition-all whitespace-nowrap text-[11px] md:text-sm flex-shrink-0 ${profileStep === 5
                  ? "bg-white dark:bg-gray-800 text-black dark:text-white shadow-md"
                  : "text-[#909090] dark:text-gray-300"
                  }`}
              >
                {profileStep === 5 && <Key size={16} className="md:w-[18px] md:h-[18px]" />}
                <span>ورود دو مرحله ای</span>
              </button>
            </nav>
          </div>


          {loading ? (
            <div
              className=" rounded-2xl p-5 w-full h-full  font-sans shadow-sm "
              dir="rtl"
            >
              <div className="flex justify-center items-center h-48">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3E8D88]"></div>
                <span className="mr-2 text-gray-500">در حال بارگذاری...</span>
              </div>
            </div>
          ) : (
            <div className="mt-3 md:mt-4 px-1 md:px-0">
              <Outlet context={{ profileStep, setUserData, userData }} />
            </div>
          )}


        </div>
        <div className="w-1/5 rounded-r-4xl bg-gray-400 dark:bg-gray-800 shadow-[0px_0px_20px_0px_#4B4B4B0A] dark:shadow-none hidden md:flex flex-col justify-between items-center py-6 px-5">

          <div className="bg-amber-500 w-2/3 aspect-square rounded-full overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={userData.currentPictureAddress || "/user.jfif"}
              alt="Profile"
            />
          </div>

          <div className="flex flex-col gap-2 items-center">

            <div>
              <h3 className="text-[#9B0EE1] text-lg font-bold text-center">
                {`${userData?.fName || ""} ${userData?.lName || ""}`.trim() || "نام کاربر"}
              </h3>

              <p className="text-center text-[#4B4B4B] dark:text-gray-300">
                {userData?.university || "دانشجو"}
              </p>
            </div>

            <div className="text-[#4B4B4B] dark:text-gray-300 flex flex-col items-center gap-1">

              <div className="flex gap-2 items-center">
                <span>{userData.phoneNumber}</span>
                <Phone className="text-blue-500" size={18} />
              </div>

              <div className="flex gap-2 items-center">
                <span>{userData.id}</span>
                <UserCircle2 className="text-blue-500" size={18} />
              </div>

              <div className="flex gap-2 items-center">
                <span>{userData.gmail}</span>
                <Mail className="text-blue-500" size={18} />
              </div>

            </div>

            <div className="text-center">
              <h2 className="font-bold text-[#2D2D2D] dark:text-white">
                درباره من
              </h2>

              <p className="text-[#4B4B4B] dark:text-gray-300">
                {userData?.userAbout || ""}
              </p>
            </div>

            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="10"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#3C8B85"
                  strokeWidth="10"
                  strokeDasharray="289"
                  strokeDashoffset="72"
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[#3C8B85] font-bold text-3xl">
                  {userData?.profileCompletionPercentage || 0}%
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>

  )
}
