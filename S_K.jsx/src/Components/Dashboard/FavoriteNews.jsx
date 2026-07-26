// MyFavoriteNews.jsx
import {
  Home,
  Moon,
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Trash2,
  X,
  ThumbsUp,
  ThumbsDown,
  User,
  Calendar,
  XCircle,
} from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";
import { GetMyFavoriteNews } from "../../Services/GetMyFavoriteNews";
import { GetUserDetail } from "../../Services/GetUserDetail";
import moment from "moment-jalaali";

const NewsRow = ({ ne, onViewDetails, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format("jYYYY/jMM/jDD");
  };

  return (
    <div className="
      flex flex-row-reverse items-center h-[88px]
      border-b border-[#F2F2F2] dark:border-gray-700
      px-4
      hover:bg-gray-50 dark:hover:bg-gray-800
      transition-colors
      text-gray-900 dark:text-gray-100
    ">
      
      {/* actions */}
      <div className="w-24 flex items-center justify-center gap-3">
        <button
          onClick={() => onDelete(ne)}
          className="text-[#FF4D6D] hover:opacity-80 transition-colors"
        >
          <Trash2 size={18} />
        </button>

        <button
          onClick={() => onViewDetails(ne)}
          className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
        >
          <Eye size={18} />
        </button>
      </div>

      {/* author */}
      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {ne.auther || "نامشخص"}
      </div>

      {/* end date */}
      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {formatDate(ne.news?.endDate || ne.lastUpdate)}
      </div>

      {/* publish date */}
      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {formatDate(ne.news?.publishDate || ne.insertDate)}
      </div>

      {/* description */}
      <div className="flex-[2] text-center text-[#6B7280] dark:text-gray-400 text-sm truncate px-4">
        {ne.news?.miniDescribe || ne.title}
      </div>

      {/* image + title */}
      <div className="flex-1 flex ">
        <div className="flex items-center gap-3 justify-end">
      <img
  src={ne.currentImageAddressTumb || "/news-placeholder.jpg"}
  alt={ne.title}
  onError={(e) => {
    e.target.src = "/news-placeholder.jpg"
  }}
  className="w-[70px] h-[50px] rounded-lg object-cover border border-gray-200 dark:border-gray-700"
/>

          <span className="font-semibold text-gray-900 dark:text-white truncate">
            {ne.title}
          </span>
        </div>
      </div>
    </div>
  );
};
const SearchResultCard = ({ news, searchTerm, onSelect, onClose }) => {
  if (!searchTerm.trim() || news.length === 0) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 z-50 max-h-80 overflow-y-auto">
      <div className="sticky top-0 bg-white px-4 py-2 border-b border-gray-200 flex justify-between items-center">
        <span className="text-sm text-gray-500">{news.length} نتیجه یافت شد</span>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X size={16} />
        </button>
      </div>
      {news.map((item) => (
        <div
          key={item.id}
          onClick={() => onSelect(item)}
          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100"
        >
          <img
            src={item.currentImageAddressTumb}
            alt={item.title}
            className="w-12 h-8 rounded object-cover"
          />
          <div className="flex-1">
            <p className="font-medium text-gray-800 text-sm">{item.title}</p>
            <p className="text-xs text-gray-500">{item.auther || "نامشخص"}</p>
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
      <button
        onClick={onClose}
        className="text-gray-700 dark:text-gray-300 hover:text-red-500 transition-colors"
      >
        <X size={22} />
      </button>

      <h3 className="font-bold text-lg text-gray-900 dark:text-white">
        فیلتر اخبار
      </h3>
    </div>

    <div className="space-y-4">

      {/* search */}
      <div className="relative">
        <input
          type="text"
          placeholder="جستجوی خبر..."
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
          placeholder="تاریخ انتشار از"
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
          placeholder="تاریخ انتشار تا"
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

const NewsDetailModal = ({ ne, isOpen, onClose }) => {
  if (!isOpen || !ne) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format('jYYYY/jMM/jDD');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl w-[92vw] md:w-[670px] max-h-[90vh] overflow-y-auto relative shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-gray-400 hover:text-gray-600 transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="p-5 pt-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            {ne.title}
          </h2>
          <div className="w-full h-[180px] md:h-[300px] rounded-3xl overflow-hidden text-center">
            <img
              src={ne.currentImageAddressTumb}
              alt={ne.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between mb-4 mt-4 gap-3">
            <div className="flex items-center gap-3">
              <button className="bg-purple-600 mt-2 hover:bg-purple-700 text-white px-8 py-2 rounded-full text-sm font-medium">
                مشاهده جزئیات خبر
              </button>
            </div>
            <div className="flex items-center gap-4 flex-row-reverse text-gray-700">
              <div className="flex items-center gap-1">
                <ThumbsDown />
                <span>۲۰</span>
              </div>
              <div className="flex items-center gap-1 text-green-500">
                <ThumbsUp />
                <span>۲۰</span>
              </div>
              <span className="text-sm font-medium">از خبر راضی بودی؟</span>
            </div>
          </div>

          <div className="my-5">
            <h4 className="text-[#3E8D88] font-bold mb-2">توضیحات مختصر</h4>
            <p className="text-gray-700 leading-8 text-sm">
              {ne.news?.miniDescribe || ne.news?.googleDescribe || "توضیحاتی برای این خبر ثبت نشده است."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 text-center pt-4">
            <div>
              <p className="text-[#3E8D88] text-sm font-bold mb-1">نویسنده</p>
              <div className="flex items-center justify-center gap-1 text-gray-700 text-sm">
                <User />
                <span>{ne.auther || "نامشخص"}</span>
              </div>
            </div>
            <div className="flex items-center justify-center flex-col">
              <p className="text-[#3E8D88] text-sm font-bold mb-1">تاریخ انتشار</p>
              <div className="flex gap-2">
                <Calendar className="text-gray-700" />
                <p className="text-gray-700 text-sm">{formatDate(ne.news?.publishDate || ne.insertDate)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function MyFavoriteNews() {
  const [selectedNews, setSelectedNews] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [news, setNews] = useState([]);
  const [allNews, setAllNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);
  const [userData, setUserData] = useState({});
  const itemsPerPage = 5;



  const { setPageTitle } = useOutletContext();

  useEffect(() => {
    setPageTitle("اخبار مورد علاقه من");
  }, [setPageTitle]);
  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format('jYYYY/jMM/jDD');
  };

  useEffect(() => {
    fetchUserDetail();
    fetchNews();
  }, []);

  const fetchUserDetail = async () => {
    try {
      const data = await GetUserDetail();
      setUserData(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNews = async () => {
    try {
      setLoading(true);
      const data = await GetMyFavoriteNews();

      const formattedData = data.myFavoriteNews.map(item => ({
        id: item.id,
        favoriteId: item.favoriteId,
        newsId: item.newsId,
        title: item.title,
        auther: item.auther,
        currentImageAddressTumb: item.currentImageAddressTumb,
        userId: item.userId,
        news: item.news,
        insertDate: item.news?.insertDate || new Date().toISOString(),
        lastUpdate: item.news?.lastUpdate || new Date().toISOString()
      }));

      setAllNews(formattedData);
      setNews(formattedData);
      setError(null);
      setCurrentPage(1);
    } catch (err) {
      setError(err.message);
      console.error("Error loading news:", err);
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

  const applyFilters = (newSearchTerm, newStartDate, newEndDate) => {
    let filtered = [...allNews];

    if (newSearchTerm) {
      filtered = filtered.filter(item =>
        item.title?.toLowerCase().includes(newSearchTerm.toLowerCase())
      );
    }

    if (newStartDate) {
      const filterStart = persianToGregorian(newStartDate);
      if (filterStart) {
        filtered = filtered.filter(item => {
          const itemDate = new Date(item.news?.publishDate || item.insertDate);
          return itemDate >= filterStart;
        });
      }
    }

    if (newEndDate) {
      const filterEnd = persianToGregorian(newEndDate);
      if (filterEnd) {
        filtered = filtered.filter(item => {
          const itemDate = new Date(item.news?.publishDate || item.insertDate);
          return itemDate <= filterEnd;
        });
      }
    }

    setNews(filtered);
    setCurrentPage(1);
  };

  useEffect(() => {
    applyFilters(searchTerm, startDate, endDate);
  }, [searchTerm, startDate, endDate, allNews]);

  const handleSearchSelect = (item) => {
    setSearchTerm(item.title);
    setShowSearchResults(false);
  };

  const handleApplyFilter = (newSearchTerm, newStartDate, newEndDate) => {
    setSearchTerm(newSearchTerm);
    setStartDate(newStartDate);
    setEndDate(newEndDate);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = news.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(news.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  const handleDeleteNews = async (item) => {
    if (window.confirm(`آیا از حذف خبر "${item.title}" از علاقه‌مندی‌ها مطمئن هستید؟`)) {
      const newNews = allNews.filter(n => n.id !== item.id);
      setAllNews(newNews);
      setNews(newNews);
    }
  };

  const handleViewDetails = (item) => {
    setSelectedNews(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNews(null);
  };

  const handleClearStartDate = () => {
    setStartDate("");
  };

  const handleClearEndDate = () => {
    setEndDate("");
  };

  const fullName = `${userData?.fName || ""} ${userData?.lName || ""}`.trim() || "کاربر";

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
          <button onClick={fetchNews} className="px-4 py-2 bg-[#3E8D88] text-white rounded-lg">
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

 return (
  <div dir="rtl" className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <div className="mx-auto px-4">

      <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#F1F1F1] dark:border-gray-700 shadow-sm py-6">

        {/* Mobile Filter */}
        <div className="md:hidden px-4 mb-5">
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className="bg-[#B620FF] text-white px-4 py-2 rounded-xl flex items-center gap-2"
          >
            <Search size={16} />
            فیلتر
          </button>
        </div>

        {/* Filters */}
        <div className="hidden md:flex gap-4 items-end mb-6 px-6">

          {/* Search */}
          <div className="relative flex-1 max-w-[280px]">
            <label className="block font-semibold text-[#3E8D88] mb-1 text-center">
              جستجوی خبر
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
                className="w-full h-12 rounded-xl border border-[#E5E7EB] dark:border-gray-600 bg-[#F5F5F5] dark:bg-gray-700 pr-4 pl-10 outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88] text-gray-900 dark:text-gray-100"
              />

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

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
              news={allNews.filter(n =>
                n.title?.toLowerCase().includes(searchTerm.toLowerCase())
              ).slice(0, 5)}
              searchTerm={searchTerm}
              onSelect={handleSearchSelect}
              onClose={() => setShowSearchResults(false)}
            />
          </div>

          {/* Dates */}
          <div className="flex gap-4">

            {/* Start */}
            <div className="relative">
              <label className="block font-semibold text-[#3E8D88] mb-1 text-center">
                تاریخ انتشار از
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
                  className="w-36 h-12 rounded-xl border border-[#E5E7EB] dark:border-gray-600 px-3 bg-[#F5F5F5] dark:bg-gray-700 text-center cursor-pointer text-gray-900 dark:text-gray-100"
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

            {/* End */}
            <div className="relative">
              <label className="block font-semibold text-[#3E8D88] mb-1 text-center">
                تاریخ انتشار تا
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
                  className="w-36 h-12 rounded-xl border border-[#E5E7EB] dark:border-gray-600 px-3 bg-[#F5F5F5] dark:bg-gray-700 text-center cursor-pointer text-gray-900 dark:text-gray-100"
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

<div className="hidden md:block overflow-x-auto">
  <div className="min-w-[800px]">

    {/* Header */}
    <div className="flex flex-row-reverse items-center bg-[#ECECEC] dark:bg-gray-800 text-[#6B7280] dark:text-gray-300 text-sm border-b border-[#F2F2F2] dark:border-gray-700 px-4">
      <div className="w-24 py-4"></div>
      <div className="flex-1 py-4 font-bold text-center">منتشر کننده</div>
      <div className="flex-1 py-4 font-bold text-center">تاریخ پایان</div>
      <div className="flex-1 py-4 font-bold text-center">تاریخ انتشار</div>
      <div className="flex-[2] py-4 font-bold text-center">درباره خبر</div>
      <div className="flex-1 py-4 font-bold text-center">عکس و نام خبر</div>
    </div>

    {/* Rows */}
    <div>
      {currentItems.length > 0 ? (
        currentItems.map((item) => (
          <NewsRow
            key={item.id}
            ne={item}
            onViewDetails={handleViewDetails}
            onDelete={handleDeleteNews}
          />
        ))
      ) : (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          هیچ خبری یافت نشد
        </div>
      )}
    </div>

  </div>
</div>


{/* Mobile Cards */}
<div className="md:hidden px-3">
  {currentItems.length > 0 ? (
    currentItems.map((item) => (
      <div
        key={item.id}
        className="bg-white dark:bg-gray-900 rounded-3xl p-4 mb-4 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors"
      >
        <div className="flex items-center gap-3">

          <button
            onClick={() => handleViewDetails(item)}
            className="text-gray-400 dark:text-gray-300 hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
          >
            <Eye size={18} />
          </button>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 dark:text-white truncate">
              {item.title}
            </h3>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {item.auther}
            </p>

            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              {formatDate(item.news?.publishDate || item.insertDate)}
            </p>
          </div>

          <img
            src={item.currentImageAddressTumb}
            className="w-20 h-14 rounded-xl object-cover border border-gray-200 dark:border-gray-700"
          />
        </div>
      </div>
    ))
  ) : (
    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
      هیچ خبری یافت نشد
    </div>
  )}
</div>
        {/* Pagination */}
        {news.length > 0 && (
          <div className="flex justify-center items-center gap-3 mt-8">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
            >
              <ChevronRight size={18} />
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => paginate(index + 1)}
                className={`w-10 h-10 rounded-lg transition-colors ${
                  currentPage === index + 1
                    ? "bg-[#3E8D88] text-white"
                    : "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
            >
              <ChevronLeft size={18} />
            </button>
          </div>
        )}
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

    <NewsDetailModal
      ne={selectedNews}
      isOpen={isModalOpen}
      onClose={handleCloseModal}
    />
  </div>
);
}