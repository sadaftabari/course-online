import React, { useEffect, useState } from "react";
import { Search, Home, GraduationCap, Newspaper, Moon } from "lucide-react";
import { NavLink } from "react-router-dom";
import { GetCourses } from "../../Services/GetCourses";
import RelatedCourses from "../CourseList/RelatedCourses";
import { GetNews } from "../../Services/GetNews";
import RelatedNews from "../News/RelatedNews";
import { useTranslation } from "react-i18next";

export const LandingHeader = () => {
  const { t, i18n } = useTranslation();
  const [searchValue, setSearchValue] = useState("");
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchedCourses, setSearchedCourses] = useState([]);
  const [searchedNews, setSearchedNews] = useState([]);
  const [isLoadingSearchedCourses, setIsLoadingSearchedCourses] = useState(true);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [showAllNews, setShowAllNews] = useState(false);




  const toPersianNumber = (num) => {
    const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
    return num.toString().replace(/\d/g, (x) => persianDigits[x]);
  };
  async function fetchSearchedCourses() {
    try {
      setIsLoadingSearchedCourses(true);
      const searchCourse = await GetCourses({ Query: searchValue });
      console.log(2345, searchCourse);

      setSearchedCourses(searchCourse);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingSearchedCourses(false);
    }
  }
  async function fetchSearchedNews() {
    try {
      setIsLoadingSearchedCourses(true);
      const searchNews = await GetNews({ Query: searchValue });
      console.log(33, searchNews);

      setSearchedNews(searchNews);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingSearchedCourses(false);
    }
  }
  useEffect(() => {
    fetchSearchedCourses();
    fetchSearchedNews();
  }, [searchValue]);

  const stats = [
    { num: 259, title: t("landing.stats.students"), subtitle: t("landing.stats.studentsSubtitle"), subtitleColor: "text-[#06B03C]", icon: "/icon.svg" },
    { num: 15, title: t("landing.stats.news"), subtitle: t("landing.stats.newsSubtitle"), subtitleColor: "text-[#0E1CE1]", icon: "/icon1.svg" },
    { num: 97, title: t("landing.stats.teachers"), subtitle: t("landing.stats.teachersSubtitle"), subtitleColor: "text-[#4B4B4B]", icon: "/icon2.svg" },
    { num: 155, title: t("landing.stats.courses"), subtitle: t("landing.stats.coursesSubtitle"), subtitleColor: "text-[#5D0489]", icon: "/icon3.svg" },
  ];

  return (
    <div className="relative flex flex-col   w-full   md:pb-0 transition-colors duration-300">

      <div className="flex flex-col md:mt-20 lg:flex-row items-center justify-between w-full mx-auto px-4 sm:px-6 lg:px-10 gap-8 lg:gap-12">

        <div className="w-full lg:w-1/2 flex justify-center order-1">
          <img src="/vectorHero.png" alt="hero" className="w-full h-auto object-contain" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col items-center text-center gap-5 order-2">

          <div className="flex flex-row-reverse text-[26px] sm:text-[40px] font-bold gap-2 text-black dark:text-white">
            <span>{t("landing.academyName")}</span>
            <span className="text-[#3C8B85] dark:text-[#4FD1C5]">{t("landing.academyBrand")}</span>
          </div>

          <div className="text-[14px] text-right sm:text-[18px] text-black dark:text-gray-300">
            {t("landing.heroDescription")}
          </div>
          {/* <div className="hidden md:flex w-full justify-center mt-4">
            <div className="flex flex-row-reverse w-full max-w-130 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] overflow-hidden">

              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="جستجوی هر آنچه در آکادمی هست ..."
                className="flex-1 h-14 px-5 text-right bg-transparent text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none"
              />

              <button

                className="w-14 h-14 bg-[#9B0EE1] hover:bg-[#7a0ab3] flex items-center justify-center transition-colors"
              >
                <Search className="w-6 h-6 text-white" />
              </button>
         
           
            </div>
          </div> */}


          <div className="relative flex px-3 md:px-0 justify-center items-center gap-0.5 mt-6 mb-14 w-full">
            <div className=" w-14 aspect-square bg-[#3C8B85] flex justify-center items-center rounded-tl-lg rounded-bl-lg">
              <Search color="white" />
            </div>
            <input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={t("landing.searchPlaceholder")}
              type="text"
              className="text-[#909090] dark:text-gray-400 pr-3 text-right text-lg font-medium border-3 border-[#3C8B85] border-l-0 w-full md:w-122.5 h-14 rounded-tr-lg rounded-br-lg bg-white dark:bg-gray-800"
              dir="rtl"
            />

            {searchValue !== "" && (


              <div className="absolute flex flex-col top-16 right-1/2 translate-x-1/2 w-full md:w-122.5 bg-white dark:bg-gray-500 rounded-xl shadow-[0px_0px_20px_0px_#48076814] z-50 max-h-150 overflow-y-auto
">
                <div>
                  <div className="flex flex-row-reverse px-4 justify-between items-center">
                    <p>{t("landing.courses")}</p>

                    {searchedCourses?.courseFilterDtos?.length > 2 && (
                      <button
                        onClick={() => setShowAllCourses(!showAllCourses)}
                        className="text-[#1F96E6]"
                      >
                        {showAllCourses ? t("landing.showLess") : t("landing.showMore")}
                      </button>
                    )}
                  </div>

                  {searchedCourses?.courseFilterDtos?.length > 0 ? (

                    (showAllCourses
                      ? searchedCourses.courseFilterDtos
                      : searchedCourses.courseFilterDtos.slice(0, 2)
                    ).map((item) => (
                      <div
                        key={item.id}
                        className=" md:p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >

                        <RelatedCourses course={item} />
                      </div>
                    ))
                  ) : (

                    <div className="p-4 text-center text-gray-500 dark:text-white">

                      {t("landing.noCourseFound")}
                    </div>
                  )}
                </div>


                <div>
                  <div className="flex flex-row-reverse px-4 justify-between items-center">
                    <p>{t("landing.news")}</p>

                    {searchedNews?.news?.length > 2 && (
                      <button
                        onClick={() => setShowAllNews(!showAllNews)}
                        className="text-[#1F96E6]"
                      >
                        {showAllNews ? t("landing.showLess") : t("landing.showMore")}
                      </button>
                    )}
                  </div>

                  {searchedNews?.news?.length > 0 ? (
                    (showAllNews
                      ? searchedNews.news
                      : searchedNews.news.slice(0, 2)
                    ).map((item) => (
                      <div
                        key={item.id}
                        className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <RelatedNews New={item} />
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500 dark:text-white">
                      {t("landing.noNewsFound")}
                    </div>
                  )}
                </div>
              </div>

            )}
          </div>

        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full mx-auto md:px-4 sm:px-6 lg:px-10 pb-8">

        {stats.map((item, index) => (
          <div key={index} className="flex items-center justify-center gap-3">

            <img src={item.icon} className="w-10 h-10" />

            <div className="flex flex-col">

              <div className="text-[22px] font-bold text-black dark:text-white">
                {toPersianNumber(item.num)}
              </div>

              <div className="text-[14px] text-black dark:text-gray-300">
                {item.title}
              </div>

              <div className={`text-[13px] ${item.subtitleColor}`}>
                {item.subtitle}
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* <div className="md:hidden absolute bottom-0 left-0 right-0 px-3">
        <div className="relative h-16 rounded-t-[22px] bg-gradient-to-r from-[#9B0EE1] to-[#C026FF]">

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

            <NavLink to="/Teacher">
              <Moon size={24} />
            </NavLink>

          </div>

          <button
            onClick={() => setShowSearchModal(true)}
            className="absolute left-1/2 -translate-x-1/2 -top-8 w-16 h-16 rounded-full bg-[#9B0EE1] border-4 border-white flex items-center justify-center"
          >
            <Search className="text-white" size={26} />
          </button>

        </div>
      </div>

      {showSearchModal && (
        <div className="fixed inset-0 bg-black/60 z-[999] flex items-center justify-center px-4">

          <div className="bg-[#F5F5F5] dark:bg-[#121212] w-full max-w-md rounded-[30px] p-6">

            <button
              onClick={() => setShowSearchModal(false)}
              className="text-red-500 border border-red-300 px-4 py-2 rounded-xl"
            >
              بستن ✕
            </button>

            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="جستجو"
              className="w-full mt-6 h-12 px-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-transparent text-black dark:text-white"
            />

            <div className="mt-6 text-black dark:text-white">
              دوره ها
            </div>

            <div className="mt-4 text-gray-600 dark:text-gray-400">
              لیست دوره‌ها...
            </div>

          </div>

        </div>
      )} */}

    </div>
  );
};