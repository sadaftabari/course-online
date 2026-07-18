import React, { useState, useEffect } from "react";
import { useNavigate, NavLink, Outlet } from "react-router-dom";
import { User, Menu, X, Phone, Mail, LocateIcon, ChevronDown, LogOut, User2Icon, Home, GraduationCap, Newspaper, Moon, Search, MessageCircle } from "lucide-react";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import { useGetMyNoSeenAlerts } from "../../../Hooks/useGetMyNoSeenAlerts";
import { useGetUserDetail } from "../../../Hooks/useGetUserDetail";

const MainLayout = () => {
  const [isDark, setIsDark] = useDarkMode();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const token = localStorage.getItem("jwt");
  const{data:userData}=useGetUserDetail();

  const handleLogout = () => {

    localStorage.removeItem("jwt");
    localStorage.removeItem("token");

    setOpen(false);

    navigate("/");
  };

  useEffect(() => {

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [window.location.pathname]);

  useEffect(() => {
    console.log("TOKEN:", localStorage.getItem("jwt"));
  }, []);
  const {
    data: noSeenAlerts,
    isLoading,
    isError,
  } = useGetMyNoSeenAlerts();
  return (
    <div className="relative bg-[#F5F5F5] dark:bg-gray-900 transition-colors duration-300 min-h-screen flex flex-col">
      <header className="flex flex-row-reverse container m-auto gap-3 px-3 md:px-0 md:gap-0 justify-between items-center py-5 bg-[#F5F5F5] dark:bg-gray-900 transition-colors duration-300">
        {!isMobile && (
          <>
            <div>
              <img src="/Logo.png" alt="Logo" className="h-10" />
            </div>

            <nav className="flex flex-row-reverse gap-4">
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-[#9B0EE1] pb-1 relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-full after:h-0.5 after:bg-gradient-to-l after:from-[#9B0EE1] after:to-[#F5F5F5]"
                    : "text-black dark:text-gray-200 hover:text-[#9B0EE1] transition-colors"
                }
                to="/"
              >
                خانه
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-[#9B0EE1] pb-1 relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-full after:h-0.5 after:bg-gradient-to-l after:from-[#9B0EE1] after:to-[#F5F5F5]"
                    : "text-black dark:text-gray-200 hover:text-[#9B0EE1] transition-colors"
                }
                to="/courses"
              >
                دوره ها
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-[#9B0EE1] pb-1 relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-full after:h-0.5 after:bg-gradient-to-l after:from-[#9B0EE1] after:to-[#F5F5F5]"
                    : "text-black dark:text-gray-200 hover:text-[#9B0EE1] transition-colors"
                }
                to="/News"
              >
                اخبار و مقالات
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-[#9B0EE1] pb-1 relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-full after:h-0.5 after:bg-gradient-to-l after:from-[#9B0EE1] after:to-[#F5F5F5]"
                    : "text-black dark:text-gray-200 hover:text-[#9B0EE1] transition-colors"
                }
                to="/Teacher"
              >
                اساتید
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-[#9B0EE1] pb-1 relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-full after:h-0.5 after:bg-gradient-to-l after:from-[#9B0EE1] after:to-[#F5F5F5]"
                    : "text-black dark:text-gray-200 hover:text-[#9B0EE1] transition-colors"
                }
                to="/blogs"
              >
                ارتباط با ما
              </NavLink>
            </nav>

            <div className="relative">
              {!token ? (
                <button
                  onClick={() => navigate("/Login")}
                  className="rounded-2xl font-bold text-white px-6 h-10 bg-[#9B0EE1] hover:bg-[#7a0ab3]"
                >
                  ورود / ثبت نام
                </button>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setOpen(!open)}
                    className="flex items-center gap-2 bg-white dark:bg-[#4d4c4c] px-2 py-1 rounded-full shadow"
                  >
                    <img
                      src={userData?.currentPictureAddress ? userData.currentPictureAddress : "/user.jfif"}
                      className="w-9 h-9 rounded-full object-cover"
                      alt="user"
                    />

                    <ChevronDown size={18} />
                  </button>


                  {open && (
                    <div className="absolute hidden md:block left-0 mt-2 w-52 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50 overflow-hidden">

                      <button
                        onClick={() => {
                          setOpen(false);
                          navigate("/dashboard");
                        }}
                        className="w-full text-right px-4 py-3 flex justify-end gap-2 items-center hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
                      >
                        <span>                        پنل کاربری
                        </span>
                        <User2Icon />
                      </button>


                      <button
                        onClick={() => {
                          setOpen(false);
                          navigate("/dashboard/NotificationsList");
                        }}
                        className="w-full flex justify-end gap-2 items-center text-right px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
                      >


                        {noSeenAlerts?.length > 0 && (
                          <span className="bg-red-500 text-white text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                            {noSeenAlerts.length}
                          </span>
                        )}
                        <span className="flex-1">
                          نوتیفیکیشن‌ها
                        </span>

                        <MessageCircle size={18} />
                      </button>
                      <button
                        onClick={() => setOpenLogoutModal(true)}
                        className="w-full flex justify-end gap-2 items-center  text-right px-4 py-3 text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        <span> خروج از حساب کاربری</span>
                        <LogOut color="red" />
                      </button>

                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}

        {isMobile && (
          <>
            <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2  z-[9999] w-full max-w-sm">
              <div className="relative h-16 rounded-2xl bg-linear-to-r from-[#9B0EE1] to-[#C026FF] shadow-xl">

                <div className="flex items-center justify-around h-full text-white">

                  <NavLink to="/">
                    <Home size={24} />
                  </NavLink>

                  <NavLink to="/courses">
                    <GraduationCap size={24} />
                  </NavLink>

                  <div className="w-16" />

                  <NavLink to="/News">
                    <Newspaper size={24} />
                  </NavLink>


                  <button onClick={() => setIsDark(!isDark)}>
                    <Moon size={24} />
                  </button>

                </div>

                <button
                  onClick={() => setShowSearchModal(true)}
                  className="absolute left-1/2 -translate-x-1/2 -top-8 w-16 h-16 rounded-full bg-[#9B0EE1] border-4 border-white flex items-center justify-center"
                >
                  <Search className="text-white" size={26} />
                </button>

              </div>
            </div>

            {token ? (

              <button
                className="relative w-10 h-10 rounded-full bg-[#9B0EE1] flex items-center justify-center text-white hover:bg-[#7a0ab3] transition-colors"
                onClick={() => {
                  console.log("open before:", open);
                  setOpen(!open);
                }}
              >

                {open && (
                  <div className="fixed top-15 right-4 w-56 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl z-[9999] overflow-hidden">

                    <button
                      onClick={() => {
                        setOpen(false);
                        navigate("/dashboard");
                      }}
                      className="w-full text-black px-4 py-3 flex justify-end items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <span>پنل کاربری</span>
                      <User2Icon size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setOpen(false);
                        navigate("/dashboard/NotificationsList");
                      }}
                      className="w-full flex justify-end gap-2 items-center text-right px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
                    >


                      {noSeenAlerts?.length > 0 && (
                        <span className="bg-red-500 text-white text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                          {noSeenAlerts.length}
                        </span>
                      )}
                      <span className="flex-1">
                        نوتیفیکیشن‌ها
                      </span>

                      <MessageCircle size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setOpen(false);
                        setOpenLogoutModal(true);
                      }}
                      className="w-full px-4 py-3 flex justify-end items-center gap-2 text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <span>خروج از حساب کاربری</span>
                      <LogOut size={18} />
                    </button>

                  </div>
                )}
                <User className="w-5 h-5" />

              </button>
            ) : (<button
              onClick={() => {
                navigate("/login");
              }}
              className="relative  w-10 h-10 rounded-full bg-[#9B0EE1] flex items-center justify-center text-white hover:bg-[#7a0ab3] transition-colors"                  >
              <User className="w-5 h-5" />


            </button>)}

            <div className="">
              <img src="/Logo.png" alt="Logo" className="h-8" />
            </div>
          </>
        )}
      </header>

      <img
        className="hidden fixed md:block  left-5 top-1/5 z-999 cursor-pointer"
        src="/upButton.png"
        alt=""
        onClick={() => {
          window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth",
          });
        }}
      />

      <div className="hidden fixed md:flex right-5 top-1/5 z-[99] flex-col gap-2">
        <button
          onClick={() => setIsDark(!isDark)}
          className="text-2xl cursor-pointer transition-transform hover:scale-110"
          title={isDark ? "لایت مود" : "دارک مود"}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        <img src="/microfon.png" alt="" />
      </div>
      <main className=" container mx-auto  md:px-0 flex-1 dark:text-white transition-colors duration-300">
        <Outlet />
      </main>

      <img className="hidden md:block md:absolute left-0 top-1/5 z-99" src="/Squre3.png" alt="" />
      <img className="hidden md:block md:absolute right-0 top-1/10" src="/Squre1.png" alt="" />

      <footer className="relative mb-16.5 md:mb-0 mt-28 md:mt-20 w-full">
        <img
          src="/greenPolygon.png"
          alt=""
          className="absolute -top-12 right-0 sm:right-12 md:right-15 w-40 sm:w-48 md:w-72 z-0"
        />

        <img
          src="/purplePolygon.png"
          alt=""
          className="absolute -top-20 md:-top-24 right-0 md:right-0 w-24 sm:w-28 md:w-44 z-10"
        />

        <div
          className="relative z-20 pt-16 pb-8"
          style={{
            background:
              "linear-gradient(91.18deg, #9B0EE1 1.23%, #3C8B85 76.29%, #9B0EE1 98.2%)",
          }}
        >
          <div className="absolute right-5 md:right-10 -top-8 md:-top-3 flex flex-col gap-4 md:gap-5 z-50">
            <a href="#">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="hover:scale-110 transition">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z" />
              </svg>
            </a>
            <a href="#">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="hover:scale-110 transition">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a href="#">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="hover:scale-110 transition">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
            </a>
            <a href="#">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:scale-110 transition">
                <path d="M21 11.5A8.5 8.5 0 0 1 8.7 19L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5z" />
                <path d="M9.5 8.5c.2-.5.4-.5.7-.5h.6c.2 0 .5.1.6.4l.8 1.9c.1.3 0 .5-.1.7l-.4.5c-.1.1-.1.3 0 .4.4.7 1.1 1.4 1.8 1.8.1.1.3.1.4 0l.5-.4c.2-.1.4-.2.7-.1l1.9.8c.3.1.4.4.4.6v.6c0 .3 0 .5-.5.7-.4.2-1 .3-1.6.2-1.4-.3-2.8-1.2-4-2.4s-2.1-2.6-2.4-4c-.1-.6 0-1.2.2-1.6z" />
              </svg>
            </a>
          </div>

          <div className="container mx-auto px-4 ">
            <div className="flex flex-col lg:flex-row-reverse justify-between items-center lg:items-center text-white gap-12">
              <div className="grid grid-cols-3 gap-6 md:gap-10 text-center lg:text-right order-2 lg:order-3">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex flex-col gap-3">
                    <h3 className="font-bold text-xl text-white">لینک ها</h3>
                    <NavLink className="hover:text-amber-300 transition-colors text-sm" to="/values">دوره ها</NavLink>
                    <NavLink className="hover:text-amber-300 transition-colors text-sm" to="/advisors">اساتید برتر</NavLink>
                    <NavLink className="hover:text-amber-300 transition-colors text-sm" to="/partners">خبرهای داغ</NavLink>
                    <NavLink className="hover:text-amber-300 transition-colors text-sm" to="/partner">اساتید برتر</NavLink>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 items-center order-1 lg:order-2 w-full lg:w-auto">
                <img src="/Logo2133.png" alt="" className="w-48 md:w-auto" />
                <div className="text-center">همین حالا اقدام کن و به ما ملحق شو</div>
                <div className="flex w-full max-w-md">
                  <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-l-md whitespace-nowrap">
                    ارسال
                  </button>
                  <input
                    type="text"
                    placeholder="متن پیام شما"
                    className="flex-1 min-w-0 px-4 py-3 bg-gray-200 outline-none text-right rounded-r-md text-gray-700 placeholder-gray-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 items-center lg:items-end text-center lg:text-right order-1">
                <h3 className="text-2xl font-bold">ارتباط با ما</h3>
                <div className="flex gap-2 items-center">
                  <div>09115565987</div>
                  <Phone size={18} />
                </div>
                <div className="flex gap-2 items-center">
                  <div>example@gmail.com</div>
                  <Mail size={18} />
                </div>
                <div className="flex gap-2 items-center">
                  <div>مازندران ، ساری ، بهترین مکان برای ...</div>
                  <LocateIcon size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {openLogoutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999]">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-6 w-[320px] text-center">

            <h2 className="text-lg font-bold mb-4 text-black dark:text-white">
              آیا مطمئن هستید؟
            </h2>

            <p className="text-sm text-gray-500 mb-6">
              با خروج از حساب کاربری، دسترسی شما قطع می‌شود
            </p>

            <div className="flex justify-between gap-3">
              <button
                onClick={() => setOpenLogoutModal(false)}
                className="flex-1 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                انصراف
              </button>

              <button
                onClick={() => {
                  handleLogout();
                  setOpenLogoutModal(false);
                }}
                className="flex-1 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600"
              >
                خروج
              </button>
            </div>

          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-[999] flex items-end md:hidden">

          <div className="bg-white dark:bg-[#1a1a1a] w-full rounded-t-2xl p-5">

            <div className="flex justify-center mb-4">
              <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <img
                src="/user.jfif"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-black dark:text-white">
                  حساب کاربری
                </p>
                <p className="text-sm text-gray-500">منوی اصلی</p>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="mr-auto text-gray-500"
              >
                ✕
              </button>
            </div>

            {/* NAV LINKS */}
            <div className="flex flex-col gap-2">

              <button onClick={() => { navigate("/"); setMobileMenuOpen(false); }} className="py-3 text-right border-b dark:border-gray-700">
                خانه
              </button>

              <button onClick={() => { navigate("/courses"); setMobileMenuOpen(false); }} className="py-3 text-right border-b dark:border-gray-700">
                دوره ها
              </button>

              <button onClick={() => { navigate("/News"); setMobileMenuOpen(false); }} className="py-3 text-right border-b dark:border-gray-700">
                اخبار و مقالات
              </button>

              <button onClick={() => { navigate("/Teacher"); setMobileMenuOpen(false); }} className="py-3 text-right border-b dark:border-gray-700">
                اساتید
              </button>

              <button onClick={() => { navigate("/blogs"); setMobileMenuOpen(false); }} className="py-3 text-right border-b dark:border-gray-700">
                ارتباط با ما
              </button>

              {/* dashboard */}
              {token && (
                <button
                  onClick={() => {
                    navigate("/dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className="py-3 text-right border-b text-purple-500"
                >
                  پنل کاربری
                </button>
              )}

              {/* auth / logout */}
              {!token ? (
                <button
                  onClick={() => {
                    navigate("/Login");
                    setMobileMenuOpen(false);
                  }}
                  className="py-3 text-right text-purple-600 font-bold"
                >
                  ورود / ثبت نام
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setOpenLogoutModal(true);
                  }}
                  className="py-3 text-right text-red-500 font-bold"
                >
                  خروج از حساب کاربری
                </button>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainLayout;