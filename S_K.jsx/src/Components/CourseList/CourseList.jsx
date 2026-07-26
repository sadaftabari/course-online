import { LayoutGrid, Menu, Search } from 'lucide-react'
import { useEffect, useRef, useState, useCallback } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';

import { GetCourseCategories } from '../../Services/GetCourseCategories';
import { GetCourseLevel } from '../../Services/GetCourseLevel';
import { GetCourseTeachers } from '../../Services/GetCourseTeachers';
import { GetCourses } from '../../Services/GetCourses';
import CourseCard from '../global/CourseCard';
import CourseCardSkeleton from '../Skeletons/NewCardSkeleton';
import RelatedCorses from './RelatedCourses';
import FilterPanel from './FilterPanel';

const CoursesPerPage = 6;
const DEFAULT_PRICE_RANGE = [0, 1000000000];

export const CourseList = () => {

  const [sortBy, setSortBy] = useState("");
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const [price, setPrice] = useState(DEFAULT_PRICE_RANGE);
  const [debouncedPrice, setDebouncedPrice] = useState(DEFAULT_PRICE_RANGE);

  const [openFilter, setOpenFilter] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(true);

  const [CourseCat, setCourseCat] = useState([]);
  const [CourseLevels, setCourseLevels] = useState([]);
  const [CourseTeachers, setCourseTeachers] = useState([]);
  const [searchedCourses, setSearchedCourses] = useState([]);

  const [isLoadingCourseCat, setIsLoadingCourseCat] = useState(true);
  const [isLoadingCourseLevels, setIsLoadingCourseLevels] = useState(true);
  const [isLoadingCourseTeacher, setIsLoadingCourseTeacher] = useState(true);
  const [isLoadingSearchedCourses, setIsLoadingSearchedCourses] = useState(true);

  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sorting, setSorting] = useState({});

  const sorts = [
    { title: "جدیدترین", sortingCol: "date", sortType: "DESC" },
    { title: "محبوب ترین", sortingCol: "Rate", sortType: "asc" },
    { title: "گران ترین", sortingCol: "cost", sortType: "DESC" },
    { title: "ارزان ترین", sortingCol: "cost", sortType: "asc" },
  ];

  const handelSorting = (value) => {
    const index = Number(value);
    const { sortingCol, sortType } = sorts[index] || {};
    setSortBy(value);
    setSorting({ sortingCol, sortType });
  };

  const handlePriceChange = (newPrice) => {
    setPrice(newPrice);
  };

  const isPriceFilterActive =
    debouncedPrice[0] !== DEFAULT_PRICE_RANGE[0] ||
    debouncedPrice[1] !== DEFAULT_PRICE_RANGE[1];

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isLoadingCourses,
  } = useInfiniteQuery({
    queryKey: [
      "courses",
      selectedLevels,
      selectedTeachers,
      selectedCategories,
      debouncedPrice,
      sorting,
    ],
    queryFn: async ({ pageParam = 1 }) => {
      const filters = {
        levels: selectedLevels.map((item) => item.id),
        teacherIds: selectedTeachers.map((item) => item.teacherId),
        CatId: selectedCategories.map((cat) => cat.id),
        currentPage: pageParam,
        CoursesPerPage,
        ...sorting,
      };

      if (isPriceFilterActive) {
        filters.CostUp = debouncedPrice[1];
        filters.CostDown = debouncedPrice[0];
      }

      return await GetCourses(filters);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const totalPages = Math.ceil((lastPage.totalCount || 0) / CoursesPerPage);
      const nextPage = allPages.length + 1;
      return nextPage <= totalPages ? nextPage : undefined;
    },
  });

  const courses = data?.pages.flatMap((page) => page.courseFilterDtos || []) ?? [];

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


  async function fetchCoursesCat() {
    try {
      setIsLoadingCourseCat(true);
      const CourseCats = await GetCourseCategories();
      setCourseCat(CourseCats);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingCourseCat(false);
    }
  }

  async function fetchCoursesLevel() {
    try {
      setIsLoadingCourseLevels(true);
      const CourseLevel = await GetCourseLevel();
      setCourseLevels(CourseLevel);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingCourseLevels(false);
    }
  }

  async function fetchCoursesTeacher() {
    try {
      setIsLoadingCourseTeacher(true);
      const Courseteacher = await GetCourseTeachers();
      setCourseTeachers(Courseteacher);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingCourseTeacher(false);
    }
  }

  async function fetchSearchedCourses() {
    try {
      setIsLoadingSearchedCourses(true);
      const searchCourse = await GetCourses({ Query: debouncedSearch });
      setSearchedCourses(searchCourse);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingSearchedCourses(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedPrice(price);
    }, 500);

    return () => clearTimeout(timer);
  }, [price]);

  useEffect(() => {
    fetchCoursesCat();
    fetchCoursesLevel();
    fetchCoursesTeacher();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchText.trim());
    }, 400);

    return () => clearTimeout(t);
  }, [searchText]);

  useEffect(() => {
    if (!debouncedSearch) {
      setSearchedCourses([]);
      setIsLoadingSearchedCourses(false);
      return;
    }

    fetchSearchedCourses();
  }, [debouncedSearch]);

  return (
    <div className="relative">
      <img src="/courselist/triangle.png" alt="" className="absolute left-0 top-2/3" />
      <div className="container m-auto relative">

        <div>
          <div className="flex justify-center">
            <img src="/courselist/vectright.png" alt="" />
            <p className="text-[#4B4B4B] dark:text-gray-400 text-[14px]">با هر دوره، یک قدم جلوتر</p>
            <img src="/courselist/vectleft.png" alt="" />
          </div>
          <h1 className="w-full text-center font-bold text-2xl mt-2 dark:text-white">دوره های آموزشی ما</h1>
        </div>

        <div className="relative flex px-3 md:px-0 justify-center items-center gap-0.5 mt-6 mb-14">
          <div className="z-99 w-14 aspect-square bg-[#3C8B85] flex justify-center items-center rounded-tl-lg rounded-bl-lg">
            <Search color="white" />
          </div>
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="دنبال چه دوره هایی هستی ؟ ..."
            type="text"
            className="text-[#909090] dark:text-gray-400 pr-3 text-right text-lg font-medium border-3 border-[#3C8B85] border-l-0 w-full md:w-122.5 h-14 rounded-tr-lg rounded-br-lg bg-white dark:bg-gray-800"
            dir="rtl"
          />
          <img
            className="absolute left-0 md:left-105 z-0"
            src="/courselist/Squre.png"
            alt=""
          />
          {searchText !== "" && (
            <div className="absolute top-16 right-1/2 translate-x-1/2 w-full md:w-122.5 bg-white dark:bg-gray-800 rounded-xl shadow-[0px_0px_20px_0px_#48076814] z-50 max-h-110 overflow-y-auto">

              {isLoadingSearchedCourses ? (
                <div className="p-5 text-center text-gray-500 dark:text-gray-400">
                  در حال جستجو...
                </div>
              ) : searchedCourses?.courseFilterDtos?.length > 0 ? (

                searchedCourses.courseFilterDtos.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setIsSearchOpen(false)}
                    className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                  >
                    <RelatedCorses course={item} />
                  </div>
                ))

              ) : (
                <div className="p-5 text-center text-gray-500 dark:text-gray-400">
                  نتیجه‌ای پیدا نشد
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-8 items-start">
          <div className="w-3/4 flex-1 flex flex-col gap-8">
            <div className="shadow-[0px_0px_20px_0px_#48076814] dark:bg-gray-800 rounded-2xl p-5 w-full flex flex-row-reverse justify-between items-center">
              <div className="relative hidden md:block ">
                <select
                  dir="rtl"
                  value={sortBy}
                  onChange={(e) => handelSorting(e.target.value)}
                  className="w-48 h-10 pr-3  bg-[#F5F5F5] dark:bg-gray-700 dark:text-gray-200 border border-[#E5E5E5] dark:border-gray-600 rounded-lg"
                >
                  <option value="">مرتب سازی بر اساس</option>
                  {sorts.map((sort, i) => (
                    <option key={i}
                      value={i}>{sort.title} </option>
                  ))}
                </select>
              </div>

              <div className="md:hidden flex justify-end mb-4">
                <button
                  onClick={() => setIsFilterModalOpen(true)}
                  className="bg-[#9B0EE1] text-white px-5 py-3 rounded-xl"
                >
                  فیلتر ها
                </button>
              </div>

              <div className="flex items-center gap-2">
                <LayoutGrid color="white" className="bg-[#9B0EE1] w-8 h-8 p-0.5 rounded-lg" />
                <Menu color="purple" className="w-8 h-8 p-0.5 rounded-lg shadow-[0px_0px_20px_0px_#48076814]" />
              </div>
            </div>

            <div className="flex-1 gap-6 grid grid-cols-1 md:grid-cols-3 px-4 md:px-0">
              {isLoadingCourses ? (
                Array.from({ length: 9 }).map((_, index) => <CourseCardSkeleton key={index} />)
              ) : courses.length > 0 ? (
                courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))
              ) : (
                <div className="col-span-full flex justify-center items-center py-20">
                  <p className="text-gray-500 dark:text-gray-400 text-xl font-medium">دوره‌ای یافت نشد</p>
                </div>
              )}
            </div>

            {/* عنصر نامرئی برای تشخیص رسیدن به انتهای لیست */}
            <div ref={observerRef} className="h-4 w-full" />

            {isFetchingNextPage && (
              <div className="flex justify-center py-6">
                <span className="text-gray-500 dark:text-gray-400">در حال بارگذاری بیشتر...</span>
              </div>
            )}
          </div>

          <div className="w-1/4 hidden md:block">
            <FilterPanel
              sortBy={sortBy}
              handelSorting={handelSorting}
              sorts={sorts}

              openFilter={openFilter}
              setOpenFilter={setOpenFilter}

              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              CourseCat={CourseCat}

              selectedLevels={selectedLevels}
              setSelectedLevels={setSelectedLevels}
              CourseLevels={CourseLevels}

              selectedTeachers={selectedTeachers}
              setSelectedTeachers={setSelectedTeachers}
              CourseTeachers={CourseTeachers}

              price={price}
              setPrice={handlePriceChange}

              setSelectedLevelsAll={setSelectedLevels}
              setSelectedTeachersAll={setSelectedTeachers}
              setSelectedCategoriesAll={setSelectedCategories}
            />
          </div>
        </div>
      </div>

      {isFilterModalOpen && (
        <div className="fixed bottom-15 inset-0 z-99 md:hidden overflow-y-auto scrollbar-hide">

          <div
            onClick={() => setIsFilterModalOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          <div
            className="absolute bottom-4 right-3 left-3 bg-white dark:bg-gray-900 rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="text-gray-500 dark:text-gray-400"
              >
                بستن
              </button>

              <p className="text-[#9B0EE1] font-bold text-lg">فیلتر ها</p>
            </div>

            <FilterPanel
              sortBy={sortBy}
              handelSorting={handelSorting}
              sorts={sorts}

              openFilter={openFilter}
              setOpenFilter={setOpenFilter}

              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              CourseCat={CourseCat}

              selectedLevels={selectedLevels}
              setSelectedLevels={setSelectedLevels}
              CourseLevels={CourseLevels}

              selectedTeachers={selectedTeachers}
              setSelectedTeachers={setSelectedTeachers}
              CourseTeachers={CourseTeachers}

              price={price}
              setPrice={handlePriceChange}

              setSelectedLevelsAll={setSelectedLevels}
              setSelectedTeachersAll={setSelectedTeachers}
              setSelectedCategoriesAll={setSelectedCategories}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseList;