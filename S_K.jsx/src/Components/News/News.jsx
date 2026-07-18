import { ChevronDown, LayoutGrid, Menu, Search } from "lucide-react";
import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

import "react-range-slider-input/dist/style.css";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { GetTopNewsList } from "../../Services/GetTopNewsList";
import { GetNews } from "../../Services/GetNews";
import NewsCard from "../global/NewsCard";
import CourseCardSkeleton from "../Skeletons/NewCardSkeleton";
import { GetListNewsCategory } from "../../Services/GetListNewsCategory";
import RelatedNews from "./RelatedNews";

const newsPerPage = 9;

const News = () => {
  const [sortBy, setSortBy] = useState("");

  // لیست کامل فقط برای باکس جستجو (دست نخورده)
  const [topNewList, setTopNewList] = useState([]);

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [searchText, setSearchText] = useState("");

  const sorts = [
    { title: "جدیدترین", sortingCol: "InsertDate", sortType: "DESC" },
    { title: "قدیمی ترین", sortingCol: "InsertDate", sortType: "ASC" },
  ];

  async function fetchTopNewsForSearch() {
    try {
      const news = await GetTopNewsList();
      setTopNewList(Array.isArray(news) ? news : []);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchTopNewsForSearch();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await GetListNewsCategory();
        setCategories(data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);

  const searchedNews =
    searchText.trim() === ""
      ? []
      : topNewList.filter(
        (news) =>
          news.title?.toLowerCase().includes(searchText.toLowerCase()) ||
          news.describe?.toLowerCase().includes(searchText.toLowerCase()) ||
          news.keyword?.toLowerCase().includes(searchText.toLowerCase())
      );

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isLoadingTopNews,
  } = useInfiniteQuery({
    queryKey: ["news", sortBy, selectedCategories],
    queryFn: async ({ pageParam = 1 }) => {
      const selectedSort = sortBy !== "" ? sorts[Number(sortBy)] : null;

      const categoryParam =
        selectedCategories.length > 0
          ? selectedCategories.map((c) => c.id).join(",")
          : undefined;

      const res = await GetNews({
        PageNumber: pageParam,
        RowsOfPage: newsPerPage,
        SortingCol: selectedSort?.sortingCol,
        SortType: selectedSort?.sortType,
        NewsCategoryId: categoryParam,
      });

      return {
        news: Array.isArray(res?.news) ? res.news : [],
        totalCount: res?.totalCount ?? 0,
      };
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const totalPages = Math.ceil((lastPage.totalCount || 0) / newsPerPage);
      const nextPage = allPages.length + 1;
      return nextPage <= totalPages ? nextPage : undefined;
    },
  });

  // همه صفحات رو به یک آرایه تخت تبدیل می‌کنیم
  const allNews = useMemo(
    () => data?.pages.flatMap((page) => page.news || []) ?? [],
    [data]
  );

  // ---------- ref برای تشخیص رسیدن به انتهای لیست ----------
  const observerRef = useRef(null);

  const handleObserver = useCallback(
    (entries) => {
      const target = entries[0];
      if (target.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [hasNextPage, isFetchingNextPage, fetchNextPage]
  );

  useEffect(() => {
    const element = observerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(handleObserver, {
      threshold: 0.5,
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [handleObserver]);

  // ---------------------------------------------------------

  const start = startDate?.toDate?.();
  const end = endDate?.toDate?.();

  const dateFilteredNews = useMemo(() => {
    if (!start && !end) return allNews;

    return allNews.filter((news) => {
      const newsDate = new Date(news.insertDate);

      const startMatch = !start || newsDate >= start;

      const endMatch =
        !end ||
        newsDate <=
        new Date(end.getFullYear(), end.getMonth(), end.getDate(), 23, 59, 59);

      return startMatch && endMatch;
    });
  }, [allNews, start, end]);

  const handelSorting = (value) => {
    setSortBy(value);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setStartDate(null);
    setEndDate(null);
  };

  return (
    <div className="relative">
      <img
        src="/courselist/triangle.png"
        alt=""
        className="absolute left-0 top-2/3"
      />

      <div className="container mx-auto relative">
        <div>
          <div className="flex justify-center items-center gap-2">
            <img src="/courselist/vectright.png" alt="" />

            <p className="text-[#4B4B4B] dark:text-gray-300 text-[14px]">
              با هر خبر ، از همه جلوتر
            </p>

            <img src="/courselist/vectleft.png" alt="" />
          </div>

          <h1 className="w-full text-center font-bold text-2xl mt-2 text-black dark:text-white">
            خبر های داغ دریچه ای به دنیای تازه ها
          </h1>
        </div>

        <div className="relative px-3 md:px-0 flex justify-center items-center gap-0.5 mt-6 mb-14">
          <div className="z-99 w-14 aspect-square bg-[#3C8B85] flex justify-center items-center rounded-tl-lg rounded-bl-lg">
            <Search color="white" />
          </div>

          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="دنبال چه خبر هایی هستی ؟ ..."
            type="text"
            className="text-[#909090] dark:text-gray-300 pr-3 text-right text-lg font-medium border-3 border-[#3C8B85] dark:border-[#4FD1C5] border-l-0 w-full  md:w-122.5 h-14 rounded-tr-lg rounded-br-lg bg-white dark:bg-[#1a1a1a]"
            dir="rtl"
          />

          <img
            className="absolute left-0 md:left-110 z-0"
            src="/courselist/Squre.png"
            alt=""
          />

          {searchText.trim() !== "" && (
            <div
              className="
            absolute
            top-16
            right-1/2
            translate-x-1/2
            w-full
            md:w-122.5
            bg-white
            dark:bg-[#1a1a1a]
            rounded-xl
            shadow-[0px_0px_20px_0px_#48076814]
            dark:shadow-[0px_0px_20px_0px_#00000060]
            z-50
            max-h-110
            overflow-y-auto
          "
            >
              {searchedNews.length > 0 ? (
                searchedNews.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-[#222]"
                  >
                    <RelatedNews New={item} />
                  </div>
                ))
              ) : (
                <div className="p-5 text-center text-gray-500 dark:text-gray-400">
                  خبری پیدا نشد
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-row-reverse gap-8">
          <div className="w-1/4 hidden md:block bg-white dark:bg-[#1a1a1a] rounded-2xl p-4 h-fit shadow-[0px_0px_20px_0px_#48076814]">
            <div className="flex justify-between pt-1 px-1 pb-4 border-b border-[#DADADA] dark:border-gray-700">
              <p
                onClick={clearAllFilters}
                className="text-[#4B4B4B] dark:text-gray-300 text-[12px] cursor-pointer"
              >
                حذف همه فیلترها
              </p>

              <p className="text-[#9B0EE1] dark:text-[#d07cff] text-[14px] font-medium">
                فیلتر ها
              </p>
            </div>

            <div className="flex flex-col gap-2 text-right mt-5  ">
              <div className="relative w-full ">
                <div
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="w-full  pr-12 pl-10 bg-[#F8F8F8] dark:bg-[#111] h-12 border border-[#E5E5E5] dark:border-gray-700 rounded-xl flex items-center justify-end cursor-pointer relative"
                >
                  <LayoutGrid
                    size={18}
                    color="gray"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  />

                  <span
                    className="text-sm text-right text-[#4B4B4B] dark:text-gray-300"
                    dir="rtl"
                  >
                    {selectedCategories.length > 0
                      ? selectedCategories.length > 2
                        ? `دسته بندی : ${selectedCategories
                          .slice(0, 2)
                          .map((item) => item.categoryName)
                          .join(" ، ")} ...`
                        : `دسته بندی : ${selectedCategories
                          .map((item) => item.categoryName)
                          .join(" ، ")}`
                      : "دسته بندی"}
                  </span>

                  <ChevronDown
                    size={18}
                    color="gray"
                    className={`absolute left-3 top-1/2 -translate-y-1/2 transition ${isCategoryOpen ? "rotate-180" : ""
                      }`}
                  />
                </div>

                {isCategoryOpen && (
                  <div className="absolute z-50 mt-2 w-full bg-white dark:bg-[#1a1a1a] border border-[#E5E5E5] dark:border-gray-700 rounded-xl shadow-lg p-4 flex flex-col gap-3">
                    {categories.map((cat) => (
                      <label
                        key={cat.id}
                        className="flex flex-row-reverse items-center justify-between cursor-pointer text-black dark:text-gray-300"
                      >
                        <span>{cat.categoryName}</span>

                        <input
                          type="checkbox"
                          checked={selectedCategories.some(
                            (item) => item.id === cat.id
                          )}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedCategories([
                                ...selectedCategories,
                                cat,
                              ]);
                            } else {
                              setSelectedCategories(
                                selectedCategories.filter(
                                  (item) => item.id !== cat.id
                                )
                              );
                            }
                          }}
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 text-right mt-4">
              <p className="text-[#3C8B85] dark:text-[#4FD1C5] text-[14px] font-bold">
                تاریخ انتشار
              </p>

              <div className="flex flex-col gap-3">
                <DatePicker
                  value={startDate}
                  onChange={setStartDate}
                  calendar={persian}
                  locale={persian_fa}
                  editable={false}
                  onOpenPickNewDate={false}
                  calendarPosition="bottom-right"
                  inputClass="w-full h-12 px-3 rounded-xl border border-[#E5E5E5] dark:border-gray-700 bg-[#F8F8F8] dark:bg-[#111] text-sm text-black dark:text-white cursor-pointer"
                  placeholder="از تاریخ"
                />

                <DatePicker
                  value={endDate}
                  onChange={setEndDate}
                  calendar={persian}
                  locale={persian_fa}
                  editable={false}
                  onOpenPickNewDate={false}
                  calendarPosition="bottom-right"
                  inputClass="w-full h-12 px-3 rounded-xl border border-[#E5E5E5] dark:border-gray-700 bg-[#F8F8F8] dark:bg-[#111] text-sm text-black dark:text-white cursor-pointer"
                  placeholder="تا تاریخ"
                />
              </div>
            </div>
          </div>

          <div className="w-full md:w-3/4 flex flex-col gap-8">
            <div
              className="
            bg-white
            dark:bg-[#1a1a1a]
            shadow-[0px_0px_20px_0px_#48076814]
            dark:shadow-[0px_0px_20px_0px_#00000060]
            rounded-2xl
            p-5
            flex
            flex-row-reverse
            justify-between
            items-center
          "
            >
              <div className="md:hidden flex justify-end ">
                <button
                  onClick={() => setIsFilterModalOpen(true)}
                  className="bg-[#9B0EE1] text-white px-5 py-3 rounded-xl"
                >
                  فیلتر ها
                </button>
              </div>

              <div className="relative hidden  md:block ">
                <select
                  dir="rtl"
                  value={sortBy}
                  onChange={(e) => handelSorting(e.target.value)}
                  className="w-48 h-10 pr-3  bg-[#F5F5F5] dark:bg-gray-700 dark:text-gray-200 border border-[#E5E5E5] dark:border-gray-600 rounded-lg"
                >
                  <option value="">مرتب سازی بر اساس</option>
                  {sorts.map((sort, i) => (
                    <option key={i} value={i}>{sort.title} </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <LayoutGrid
                  color="white"
                  className="bg-[#9B0EE1] w-8 h-8 p-1 rounded-lg"
                />

                <Menu
                  color="#9B0EE1"
                  className="w-8 h-8 p-1 rounded-lg shadow"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-0">
              {isLoadingTopNews
                ? Array.from({ length: 9 }).map((_, index) => (
                  <CourseCardSkeleton key={index} />
                ))
                : dateFilteredNews.map((item) => (
                  <NewsCard key={item.id} New={item} />
                ))}
            </div>

            {!isLoadingTopNews && dateFilteredNews.length === 0 && (
              <div className="text-center text-gray-500 dark:text-gray-400 py-10">
                خبری پیدا نشد
              </div>
            )}

            {/* عنصر نامرئی برای تشخیص رسیدن به انتهای لیست */}
            <div ref={observerRef} className="h-4 w-full" />

            {isFetchingNextPage && (
              <div className="flex justify-center py-6">
                <span className="text-gray-500 dark:text-gray-400">
                  در حال بارگذاری بیشتر...
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      {isFilterModalOpen && (
        <div className="fixed bottom-15 inset-0 z-99 md:hidden overflow-y-auto scrollbar-hide">
          <div
            onClick={() => setIsFilterModalOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <div className="absolute bottom-0 right-0 left-0 bg-white dark:bg-[#1a1a1a] rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="text-gray-500 dark:text-gray-300"
              >
                بستن
              </button>

              <p className="text-[#9B0EE1] font-bold">فیلتر ها</p>
            </div>

            <div className="w-full">
              <div className="  md:hidden bg-white dark:bg-[#1a1a1a] rounded-2xl p-4 h-fit shadow-[0px_0px_20px_0px_#48076814]">
                <div className="flex justify-between pt-1 px-1 pb-4 border-b border-[#DADADA] dark:border-gray-700">
                  <p
                    onClick={clearAllFilters}
                    className="text-[#4B4B4B] dark:text-gray-300 text-[12px] cursor-pointer"
                  >
                    حذف همه فیلترها
                  </p>

                  <p className="text-[#9B0EE1] dark:text-[#d07cff] text-[14px] font-medium">
                    فیلتر ها
                  </p>
                </div>
                <div className="relative  md:hidden w-full text-right mt-4 md:mt-0">
                  <select
                    dir="rtl"
                    value={sortBy}
                    onChange={(e) => handelSorting(e.target.value)}
                    className="w-48 h-10 pr-3  bg-[#F5F5F5] dark:bg-gray-700 dark:text-gray-200 border border-[#E5E5E5] dark:border-gray-600 rounded-lg"
                  >
                    <option value="">مرتب سازی بر اساس</option>
                    {sorts.map((sort, i) => (
                      <option key={i} value={i}>{sort.title} </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2 text-right mt-5">
                  <p className="text-[#3C8B85] dark:text-[#4FD1C5] text-[14px] font-bold">
                    دسته بندی ها
                  </p>

                  <div className="relative w-full ">
                    <div
                      onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                      className="w-full pr-12 pl-10 bg-gray-50 dark:bg-gray-900 h-12 border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-end cursor-pointer relative"
                    >
                      <LayoutGrid
                        size={18}
                        color="gray"
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                      />

                      <span className="text-sm text-right text-gray-700 dark:text-gray-200">
                        {selectedCategories.length > 0
                          ? selectedCategories.length > 2
                            ? `دسته بندی : ${selectedCategories
                              .slice(0, 2)
                              .map((item) => item.categoryName)
                              .join(" ، ")} ...`
                            : `دسته بندی : ${selectedCategories
                              .map((item) => item.categoryName)
                              .join(" ، ")}`
                          : "دسته بندی"}
                      </span>

                      <ChevronDown
                        size={18}
                        color="gray"
                        className={`absolute left-3 top-1/2 -translate-y-1/2 transition ${isCategoryOpen ? "rotate-180" : ""
                          }`}
                      />
                    </div>

                    {isCategoryOpen && (
                      <div className="absolute z-50 mt-2 w-full bg-white dark:bg-[#1a1a1a] border border-[#E5E5E5] dark:border-gray-700 rounded-xl shadow-lg p-4 flex flex-col gap-3">
                        {categories.map((cat) => (
                          <label
                            key={cat.id}
                            className="flex flex-row-reverse items-center justify-between cursor-pointer text-black dark:text-gray-300"
                          >
                            <span>{cat.categoryName}</span>

                            <input
                              type="checkbox"
                              checked={selectedCategories.some(
                                (item) => item.id === cat.id
                              )}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedCategories([
                                    ...selectedCategories,
                                    cat,
                                  ]);
                                } else {
                                  setSelectedCategories(
                                    selectedCategories.filter(
                                      (item) => item.id !== cat.id
                                    )
                                  );
                                }
                              }}
                            />
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-right mt-4">
                  <p className="text-[#3C8B85] dark:text-[#4FD1C5] text-[14px] font-bold">
                    تاریخ انتشار
                  </p>

                  <div className="flex flex-col gap-3">
                    <DatePicker
                      value={startDate}
                      onChange={setStartDate}
                      calendar={persian}
                      locale={persian_fa}
                      editable={false}
                      onOpenPickNewDate={false}
                      calendarPosition="bottom-right"
                      inputClass="w-full h-12 px-3 rounded-xl border border-[#E5E5E5] dark:border-gray-700 bg-[#F8F8F8] dark:bg-[#111] text-sm text-black dark:text-white cursor-pointer"
                      placeholder="از تاریخ"
                    />

                    <DatePicker
                      value={endDate}
                      onChange={setEndDate}
                      calendar={persian}
                      onOpenPickNewDate={false}
                      locale={persian_fa}
                      editable={false}
                      calendarPosition="bottom-right"
                      inputClass="w-full h-12 px-3 rounded-xl border border-[#E5E5E5] dark:border-gray-700 bg-[#F8F8F8] dark:bg-[#111] text-sm text-black dark:text-white cursor-pointer"
                      placeholder="تا تاریخ"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default News;