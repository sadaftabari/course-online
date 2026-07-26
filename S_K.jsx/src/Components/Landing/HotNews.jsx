import React, { useState, useEffect } from "react";
import { GetTopNewsList } from "../../Services/GetTopNewsList";
import NewCardSkeleton from "../Skeletons/NewCardSkeleton";
import NewsCard from "../global/NewsCard";
import { MoveLeft, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const HotNews = () => {
  const { t } = useTranslation();
  const [topNewList, setTopNewList] = useState([]);
  const [isLoadingTopNews, setIsLoadingTopNews] = useState(true);

  const [currentPage, setCurrentPage] = useState(0);
  const [newsPerPage, setNewsPerPage] = useState(2);

  async function fetchNews() {
    try {
      setIsLoadingTopNews(true);

      const news = await GetTopNewsList();

      setTopNewList(
        Array.isArray(news) ? news.slice(0, 6) : []
      );

      setCurrentPage(0);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingTopNews(false);
    }
  }

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      if (w < 640) setNewsPerPage(2);
      else if (w < 1024) setNewsPerPage(2);
      else setNewsPerPage(3);
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setCurrentPage(0);
  }, [newsPerPage]);

  const totalPages = Math.ceil(topNewList.length / newsPerPage);

  const startIndex = currentPage * newsPerPage;
  const endIndex = startIndex + newsPerPage;

  const currentNews = topNewList.slice(startIndex, endIndex);

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage((p) => p + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage((p) => p - 1);
  };

  return (
    <div className="flex flex-col items-center py-10 px-4 gap-8  transition-colors duration-300">

      <div className="flex flex-col items-center gap-4 text-center">

        <div className="flex gap-2 items-center flex-wrap">

          <img className="w-2" src="/Polygon2.png" alt="" />
          <img className="w-4" src="/Polygon2.png" alt="" />

          <div className="text-[#4B4B4B] dark:text-gray-300 font-bold text-sm sm:text-base">
            {t("landing.sections.newsTitle")}
          </div>

          <img className="w-2" src="/Polygon1.png" alt="" />
          <img className="w-4" src="/Polygon1.png" alt="" />

        </div>

        <div className="font-bold text-[20px] sm:text-[28px] text-black dark:text-white">
          {t("landing.sections.newsHeading")}
        </div>

      </div>


      {isLoadingTopNews ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          <NewCardSkeleton />
          <NewCardSkeleton />
          <NewCardSkeleton />
        </div>
      ) : (
        <>


          <div className="w-full flex justify-center">
            <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full place-items-center">
              {currentNews.map((news) => (
                <NewsCard key={news.id} New={news} />
              ))}
            </div>
          </div>


          <div className="sm:hidden mt-4">
            <button className="px-6 py-2 border-2 border-[#9B0EE1] text-[#9B0EE1] dark:text-[#C084FC] rounded-md hover:bg-[#9B0EE1] hover:text-white transition">
              بیشتر ببینید
            </button>
          </div>


          {totalPages > 1 && (
            <div className="hidden sm:flex items-center justify-between w-full max-w-7xl mt-8 px-4 flex-row-reverse">


              <div className="flex gap-2">

                <button
                  onClick={handlePrev}
                  disabled={currentPage === 0}
                  className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 text-black dark:text-white disabled:opacity-40"
                >
                  <MoveLeft size={18} />
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentPage === totalPages - 1}
                  className="w-10 h-10 flex items-center justify-center rounded-md bg-[#9B0EE1] text-white disabled:opacity-40"
                >
                  <MoveRight size={18} />
                </button>

              </div>


              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`h-3 rounded-full transition-all ${currentPage === i
                        ? "w-8 bg-[#9B0EE1]"
                        : "w-3 bg-gray-300 dark:bg-gray-700"
                      }`}
                  />
                ))}
              </div>


              <Link
                to={"/News"}
                className="px-6 py-2 border-2 border-[#9B0EE1] text-[#9B0EE1] dark:text-[#C084FC] rounded-md hover:bg-[#9B0EE1] hover:text-white transition"
              >
                {t("landing.sections.coursesMore")}
              </Link>

            </div>
          )}

        </>
      )}

    </div>
  );
};

export default HotNews;