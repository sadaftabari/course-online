// MyFavoriteCourses.jsx
import {
  Home,
  Moon,
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  Trash2,
  X,
  ThumbsUp,
  ThumbsDown,
  GraduationCap,
  User,
  Calendar,
  XCircle,
  Trash,
} from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";
import { GetMyFavoriteCourses } from "../../Services/GetMyFavoriteCourses";
import { GetUserDetail } from "../../Services/GetUserDetail";
import moment from "moment-jalaali";
import FavoriCoursetCard from "./global/FavoritCard";
import { deleteCourseFavo } from "../../Services/deleteCourseFavo";



const SearchResultCard = ({ favoriteCourses, searchTerm, onSelect, onClose }) => {
  if (!searchTerm.trim() || favoriteCourses.length === 0) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 z-50 max-h-80 overflow-y-auto">
      <div className="sticky top-0 bg-white px-4 py-2 border-b border-gray-200 flex justify-between items-center">
        <span className="text-sm text-gray-500">{favoriteCourses.length} نتیجه یافت شد</span>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X size={16} />
        </button>
      </div>
      {favoriteCourses.map((favoriteCourse) => (
        <div
          key={favoriteCourse.id}
          onClick={() => onSelect(favoriteCourse)}
          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100"
        >
          {favoriteCourse.imageAddress ? (
            <img src={favoriteCourse.imageAddress} alt={favoriteCourse.courseTitle} className="w-12 h-8 rounded object-cover" />
          ) : (
            <div className="w-12 h-8 rounded bg-gradient-to-br from-[#3E8D88] to-[#5BAFAA]"></div>
          )}
          <div className="flex-1">
            <p className="font-medium text-gray-800 text-sm">{favoriteCourse.courseTitle}</p>
            <p className="text-xs text-gray-500">{favoriteCourse.teacheName || "نامشخص"}</p>
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-[#3E8D88]">
              {new Intl.NumberFormat('fa-IR').format(favoriteCourse.cost || 0)} تومان
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

const PersianCalendar = ({ onSelect, onClose, selectedDate, onClear }) => {
  const [currentYear, setCurrentYear] = useState(moment().jYear());
  const [currentMonth, setCurrentMonth] = useState(moment().jMonth() + 1);
  const [selectedDay, setSelectedDay] = useState(() => {
    if (selectedDate) {
      const parts = selectedDate.split('/');
      return parseInt(parts[2]);
    }
    return null;
  });

  const months = [
    "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
    "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
  ];

  const getDaysInMonth = (year, month) => {
    return moment(`${year}/${month}/01`, 'jYYYY/jMM/jDD').daysInMonth();
  };

  const handleDaySelect = (day) => {
    setSelectedDay(day);
    const persianDate = `${currentYear}/${currentMonth}/${day}`;
    onSelect(persianDate);
    onClose();
  };

  const handleClear = () => {
    setSelectedDay(null);
    if (onClear) {
      onClear();
    }
    onClose();
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const firstDayOfMonth = moment(`${currentYear}/${currentMonth}/01`, 'jYYYY/jMM/jDD').day();
  const adjustedFirstDay = (firstDayOfMonth + 1) % 7;

  return (
    <div className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-lg border border-gray-200 p-4 z-50 min-w-[320px]">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => {
            if (currentMonth === 1) {
              setCurrentMonth(12);
              setCurrentYear(currentYear - 1);
            } else {
              setCurrentMonth(currentMonth - 1);
            }
          }}
          className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
        >
          <ChevronRight size={18} />
        </button>
        <span className="font-bold text-gray-800">
          {months[currentMonth - 1]} {currentYear}
        </span>
        <button
          onClick={() => {
            if (currentMonth === 12) {
              setCurrentMonth(1);
              setCurrentYear(currentYear + 1);
            } else {
              setCurrentMonth(currentMonth + 1);
            }
          }}
          className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
        >
          <ChevronLeft size={18} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((day) => (
          <div key={day} className="text-center text-xs text-gray-500 py-1">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array(adjustedFirstDay).fill(null).map((_, i) => (
          <div key={`empty-${i}`} className="h-8" />
        ))}
        {days.map((day) => (
          <button
            key={day}
            onClick={() => handleDaySelect(day)}
            className={`text-center py-2 rounded-lg hover:bg-[#3E8D88] hover:text-white transition-colors ${selectedDay === day ? "bg-[#3E8D88] text-white" : "text-gray-700"
              }`}
          >
            {day}
          </button>
        ))}
      </div>
      <button
        onClick={handleClear}
        className="w-full mt-3 text-red-500 text-sm py-2 rounded-lg hover:bg-red-50 transition-colors"
      >
        پاک کردن تاریخ
      </button>
    </div>
  );
};

const FilterModal = ({ isOpen, onClose, onApplyFilter, searchTerm, setSearchTerm, startDate, setStartDate, endDate, setEndDate }) => {
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [localStartDate, setLocalStartDate] = useState(startDate);
  const [localEndDate, setLocalEndDate] = useState(endDate);
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);

  useEffect(() => {
    setLocalSearchTerm(searchTerm);
    setLocalStartDate(startDate);
    setLocalEndDate(endDate);
  }, [searchTerm, startDate, endDate]);

  if (!isOpen) return null;

  const handleApply = () => {
    onApplyFilter(localSearchTerm, localStartDate, localEndDate);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center">
  <div className="bg-white dark:bg-[#1A1A1A] w-full md:w-[500px] rounded-t-[32px] md:rounded-3xl p-5 transition-colors">

    {/* header */}
    <div className="flex justify-between items-center mb-6">
      <button onClick={onClose} className="text-gray-700 dark:text-gray-300 hover:text-red-500 transition-colors">
        <X size={22} />
      </button>

      <h3 className="font-bold text-lg text-gray-900 dark:text-white">
        فیلتر دوره‌ها
      </h3>
    </div>

    <div className="space-y-4">

      {/* search */}
      <div className="relative">
        <input
          type="text"
          placeholder="جستجوی دوره..."
          value={localSearchTerm}
          onChange={(e) => setLocalSearchTerm(e.target.value)}
          className="w-full h-12 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-gray-900 dark:text-white pr-4 pl-10 outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
        />

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
        />
      </div>

      {/* start date */}
      <div className="relative">
        <input
          type="text"
          placeholder="تاریخ شروع"
          value={localStartDate}
          onClick={() => {
            setShowStartCalendar(!showStartCalendar);
            setShowEndCalendar(false);
          }}
          readOnly
          className="w-full h-12 rounded-xl border border-gray-200 dark:border-gray-700 px-4 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-gray-900 dark:text-white cursor-pointer outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
        />

        {localStartDate && (
          <button
            onClick={() => setLocalStartDate("")}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
          >
            <XCircle size={18} />
          </button>
        )}

        {showStartCalendar && (
          <PersianCalendar
            onSelect={(date) => {
              setLocalStartDate(date);
              setShowStartCalendar(false);
            }}
            onClose={() => setShowStartCalendar(false)}
            selectedDate={localStartDate}
            onClear={() => setLocalStartDate("")}
          />
        )}
      </div>

      {/* end date */}
      <div className="relative">
        <input
          type="text"
          placeholder="تاریخ پایان"
          value={localEndDate}
          onClick={() => {
            setShowEndCalendar(!showEndCalendar);
            setShowStartCalendar(false);
          }}
          readOnly
          className="w-full h-12 rounded-xl border border-gray-200 dark:border-gray-700 px-4 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-gray-900 dark:text-white cursor-pointer outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
        />

        {localEndDate && (
          <button
            onClick={() => setLocalEndDate("")}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
          >
            <XCircle size={18} />
          </button>
        )}

        {showEndCalendar && (
          <PersianCalendar
            onSelect={(date) => {
              setLocalEndDate(date);
              setShowEndCalendar(false);
            }}
            onClose={() => setShowEndCalendar(false)}
            selectedDate={localEndDate}
            onClear={() => setLocalEndDate("")}
          />
        )}
      </div>

      {/* apply button */}
      <button
        onClick={handleApply}
        className="w-full h-12 rounded-xl bg-[#B620FF] text-white font-bold hover:bg-[#9B0EE1] transition-colors"
      >
        اعمال فیلتر
      </button>

    </div>
  </div>
</div>
  );
};
const formatDate = (dateString) => {
  if (!dateString) return "نامشخص";
  const date = new Date(dateString);
  return moment(date).format('jYYYY/jMM/jDD');
};



export default function MyFavoriteCourses() {
  const [selectedFavoriteCourse, setSelectedFavoriteCourse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [favoriteCourses, setFavoriteCourses] = useState([]);
  const [allFavoriteCourses, setAllFavoriteCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [userData, setUserData] = useState({});
  const [selectedCourseForDelete, setSelectedCourseForDelete] = useState(null);
  const [selectedCourseDetail, setSelectedCourseDetail] = useState(null);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  const itemsPerPage = 5;

  const { setPageTitle } = useOutletContext();
  useEffect(() => {
    setPageTitle("دوره های مورد علاقه من");
  }, []);
  const fetchUserDetail = async () => {
    try {
      const data = await GetUserDetail();
      setUserData(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchFavoriteCourses = async () => {
    try {
      setLoading(true);
      const data = await GetMyFavoriteCourses();
      console.log(21, data);

      setFavoriteCourses(data);
      setError(null);
      setCurrentPage(1);
    } catch (err) {
      setError(err.message);
      console.error("Error loading favorite courses:", err);
    } finally {
      setLoading(false);
    }
  };

  const persianToGregorian = (persianDate) => {
    if (!persianDate) return null;
    const [year, month, day] = persianDate.split('/');
    const gregorian = moment(`${year}/${month}/${day}`, 'jYYYY/jMM/jDD').toDate();
    return gregorian;
  };

  const handleDelete = async (id) => {
    try {
      setIsDeleteLoading(true);
      await deleteCourseFavo(id);
      fetchFavoriteCourses();

      setSelectedCourseForDelete(null);


    } catch (error) {
      console.log(error);
    } finally {
      setIsDeleteLoading(false);
    }
  };

  useEffect(() => {
    fetchFavoriteCourses();
  }, []);


  const handleSearchSelect = (favoriteCourse) => {
    setSearchTerm(favoriteCourse.courseTitle);
    setShowSearchResults(false);
  };

  const handleApplyFilter = (newSearchTerm, newStartDate, newEndDate) => {
    setSearchTerm(newSearchTerm);
    setStartDate(newStartDate);
    setEndDate(newEndDate);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  // const currentItems = favoriteCourses?.favoriteCourseDto.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(favoriteCourses.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };



  const handleViewDetails = (favoriteCourse) => {
    setSelectedFavoriteCourse(favoriteCourse);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFavoriteCourse(null);
  };

  const handleClearStartDate = () => {
    setStartDate("");
  };

  const handleClearEndDate = () => {
    setEndDate("");
  };


  if (loading) {
    return (
      <div dir="rtl" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3E8D88] mx-auto"></div>
          <p className="mt-4 text-gray-600">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div dir="rtl" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">خطا: {error}</p>
          <button onClick={fetchFavoriteCourses} className="px-4 py-2 bg-[#3E8D88] text-white rounded-lg">
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen">
      <div className="mx-auto md:px-4">

  {/* موبایل فیلتر */}
  <div className="md:hidden px-4 mb-5">
    <button
      onClick={() => setIsFilterModalOpen(true)}
      className="bg-[#B620FF] text-white px-4 py-2 rounded-xl flex items-center gap-2"
    >
      <Search size={16} />
      فیلتر
    </button>
  </div>

  {/* کارت اصلی */}
  <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#F1F1F1] dark:border-gray-700 shadow-sm py-6">

    {/* فیلتر دسکتاپ */}
    <div className="hidden md:flex gap-4 items-end mb-6 px-6">

      {/* search */}
      <div className="relative flex-1 max-w-[280px]">
        <label className="block font-semibold text-[#3E8D88] mb-1 text-center">
          جستجوی دوره
        </label>

        <div className="relative">
          <input
            type="text"
            placeholder="جستجو ..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowSearchResults(true);
            }}
            onFocus={() => setShowSearchResults(true)}
            className="w-full h-12 rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-black dark:text-white pr-4 pl-10 outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
          />

          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />

          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm("");
                setShowSearchResults(false);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XCircle size={18} />
            </button>
          )}
        </div>

        <SearchResultCard
          favoriteCourses={allFavoriteCourses
            .filter(c =>
              c.courseTitle?.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .slice(0, 5)}
          searchTerm={searchTerm}
          onSelect={handleSearchSelect}
          onClose={() => setShowSearchResults(false)}
        />
      </div>

      {/* date filters */}
      <div className="flex gap-4">

        {/* start date */}
        <div className="relative">
          <label className="block font-semibold text-[#3E8D88] mb-1 text-center">
            تاریخ شروع
          </label>

          <div className="relative">
            <input
              type="text"
              value={startDate}
              onClick={() => {
                setShowStartCalendar(!showStartCalendar);
                setShowEndCalendar(false);
              }}
              readOnly
              placeholder="انتخاب تاریخ"
              className="w-36 h-12 rounded-xl border border-[#E5E7EB] dark:border-gray-700 px-3 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-center cursor-pointer text-black dark:text-white"
            />

            {startDate && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearStartDate();
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
              >
                <XCircle size={16} />
              </button>
            )}
          </div>

          {showStartCalendar && (
            <PersianCalendar
              onSelect={(date) => {
                setStartDate(date);
                setShowStartCalendar(false);
              }}
              onClose={() => setShowStartCalendar(false)}
              selectedDate={startDate}
              onClear={handleClearStartDate}
            />
          )}
        </div>

        {/* end date */}
        <div className="relative">
          <label className="block font-semibold text-[#3E8D88] mb-1 text-center">
            تاریخ پایان
          </label>

          <div className="relative">
            <input
              type="text"
              value={endDate}
              onClick={() => {
                setShowEndCalendar(!showEndCalendar);
                setShowStartCalendar(false);
              }}
              readOnly
              placeholder="انتخاب تاریخ"
              className="w-36 h-12 rounded-xl border border-[#E5E7EB] dark:border-gray-700 px-3 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-center cursor-pointer text-black dark:text-white"
            />

            {endDate && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearEndDate();
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
              >
                <XCircle size={16} />
              </button>
            )}
          </div>

          {showEndCalendar && (
            <PersianCalendar
              onSelect={(date) => {
                setEndDate(date);
                setShowEndCalendar(false);
              }}
              onClose={() => setShowEndCalendar(false)}
              selectedDate={endDate}
              onClear={handleClearEndDate}
            />
          )}
        </div>

      </div>
    </div>

    {/* table header */}
    <div className="md:overflow-x-auto">
      <div className="md:min-w-[800px]">

        <div className="hidden md:flex items-center flex-row-reverse bg-[#ECECEC] dark:bg-[#2A2A2A] text-[#6B7280] dark:text-gray-300 text-sm border-b border-[#F2F2F2] dark:border-gray-700 px-4">

          <div className="w-24 py-4"></div>
          <div className="flex-1 py-4 font-bold text-center">سطح دوره</div>
          <div className="flex-1 py-4 font-bold text-center">قیمت</div>
          <div className="flex-1 py-4 font-bold text-center">تاریخ پایان</div>
          <div className="flex-1 py-4 font-bold text-center">تاریخ شروع</div>
          <div className="flex-1 py-4 font-bold text-center">نام استاد</div>
          <div className="flex-1 py-4 font-bold text-center">عکس و نام دوره</div>

        </div>

        {/* rows */}
        <div>
          {favoriteCourses?.favoriteCourseDto?.length > 0 ? (
            favoriteCourses.favoriteCourseDto.map((favoriteCourse) => (
              <FavoriCoursetCard
                key={favoriteCourse.id}
                favoriteCourse={favoriteCourse}
                onViewDetails={() => setSelectedCourseDetail(favoriteCourse)}
                onDelete={() => setSelectedCourseForDelete(favoriteCourse.id)}
              />
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              هیچ دوره‌ای یافت نشد
            </div>
          )}
        </div>

      </div>
    </div>

  </div>
</div>

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilter={handleApplyFilter}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
      />



    {selectedCourseForDelete && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white dark:bg-[#1A1A1A] text-gray-900 dark:text-gray-100 rounded-2xl p-6 w-[90vw] max-w-md text-center shadow-xl dark:shadow-none border border-transparent dark:border-gray-700">

      {/* icon */}
      <div className="w-10 h-10 flex justify-center items-center mx-auto mb-3 rounded-full border border-red-500 bg-red-100 dark:bg-red-900/20">
        <Trash className="text-red-600 dark:text-red-400" />
      </div>

      {/* title */}
      <h2 className="text-lg font-bold mb-4 text-red-600 dark:text-red-400">
        حذف دوره
      </h2>

      {/* text */}
      <p className="mb-6 text-gray-700 dark:text-gray-300">
        مطمئنی میخوای دوره ات رو حذف کنی؟
      </p>

      {/* actions */}
      <div className="flex justify-center gap-3">

        <button
          onClick={() => setSelectedCourseForDelete(null)}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          انصراف
        </button>

        <button
          onClick={() => handleDelete(selectedCourseForDelete)}
          disabled={isDeleteLoading}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition-colors disabled:opacity-50"
        >
          {isDeleteLoading ? "در حال حذف..." : "حذف دوره"}
        </button>

      </div>
    </div>
  </div>
)}
  {selectedCourseDetail && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    
    <div className="bg-white dark:bg-[#1A1A1A] text-gray-900 dark:text-gray-100 rounded-2xl w-[92vw] md:w-[670px] max-h-[90vh] overflow-y-auto relative shadow-xl dark:shadow-none border border-transparent dark:border-gray-700">

      <button
        onClick={() => setSelectedCourseDetail(null)}
        className="absolute top-3 left-3 text-gray-400 hover:text-gray-200 transition-colors z-10"
      >
        <X size={20} />
      </button>

      <div className="p-5 pt-6">

        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
          {selectedCourseDetail.courseTitle}
        </h2>

        {/* image */}
        <div className="w-full h-45 md:h-75 rounded-3xl overflow-hidden text-center bg-gray-100 dark:bg-gray-800">
          {selectedCourseDetail.imageAddress ? (
            <img
              src={selectedCourseDetail.imageAddress}
              alt={selectedCourseDetail.courseTitle}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#3E8D88] to-[#5BAFAA] flex items-center justify-center text-white">
              تصویر دوره
            </div>
          )}
        </div>

        {/* actions */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 mt-4 gap-3">

          <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-2 rounded-full text-sm font-medium">
            مشاهده جزئیات دوره
          </button>

          <div className="flex items-center gap-4 flex-row-reverse text-gray-700 dark:text-gray-300">

            <div className="flex items-center gap-1">
              <ThumbsDown />
              <span>۲۰</span>
            </div>

            <div className="flex items-center gap-1 text-green-500">
              <ThumbsUp />
              <span>۲۰</span>
            </div>

            <span className="text-sm font-medium">
              از دوره راضی بودی؟
            </span>

          </div>

        </div>

        {/* price + status */}
        <div className="flex flex-col md:flex-row justify-between gap-3">

          <div className="text-right flex flex-col">
            <p className="font-bold text-gray-700 dark:text-gray-300 mb-1">
              قیمت دوره
            </p>

            <p className="font-extrabold text-xl text-gray-900 dark:text-white">
              {new Intl.NumberFormat("fa-IR").format(selectedCourseDetail.cost || 0)}
              <span className="text-purple-600 mr-1 text-sm">تومان</span>
            </p>
          </div>

          <div className="flex items-center gap-5 flex-row-reverse">

            <div className="text-[#3E8D88] text-xs mb-1">%۷۰</div>

            <div className="w-24 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="w-[70%] h-full bg-[#3E8D88]" />
            </div>

            <div className="text-center">
              <p className="font-bold text-gray-700 dark:text-gray-300">
                وضعیت پرداخت
              </p>
            </div>

          </div>

        </div>

        {/* description */}
        <div className="my-5">
          <h4 className="text-[#3E8D88] font-bold mb-2">
            توضیحات مختصر
          </h4>

          <p className="text-gray-700 dark:text-gray-300 leading-8 text-sm">
            {selectedCourseDetail.course?.describe ||
              "توضیحاتی برای این دوره ثبت نشده است."}
          </p>
        </div>

        {/* info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 text-center pt-4">

          <div>
            <p className="text-[#3E8D88] text-sm font-bold mb-1">مدرس</p>
            <div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300 text-sm">
              <GraduationCap />
              <span>{selectedCourseDetail.teacheName || "نامشخص"}</span>
            </div>
          </div>

          <div>
            <p className="text-[#3E8D88] text-sm font-bold mb-1">تعداد دانشجویان</p>
            <div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300 text-sm">
              <User />
              <span>۰ دانشجو</span>
            </div>
          </div>

          <div className="flex items-center justify-center flex-col">
            <p className="text-[#3E8D88] text-sm font-bold mb-1">
              تاریخ شروع-پایان
            </p>

            <div className="flex gap-2 text-gray-700 dark:text-gray-300">
              <Calendar />
              <p className="text-sm">
                {formatDate(selectedCourseDetail.startDate || selectedCourseDetail.lastUpdate)} -
                {formatDate(selectedCourseDetail.endDate || selectedCourseDetail.lastUpdate)}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  </div>
)}
    </div>
  );
}