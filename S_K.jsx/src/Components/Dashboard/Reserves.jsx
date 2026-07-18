// Reserves.jsx
import { Search, ChevronLeft, ChevronRight, Eye, X, XCircle } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";
import { GetMyCoursesReserve } from "../../Services/GetMyCoursesReserve";
import { GetUserDetail } from "../../Services/GetUserDetail";
import moment from "moment-jalaali";
import ReserveDetailModal from "./ReserveDetailModal";
import { StepOneToPay } from "../../Services/StepOneToPay";


const normalizeAccept = (item) => {
  const raw =
    item?.accept ??
    item?.Accept ??
    item?.isAccept ??
    item?.IsAccept ??
    item?.accepted ??
    item?.isAccepted ??
    null;

  if (typeof raw === "boolean") return raw;
  if (typeof raw === "number") return raw === 1;
  if (typeof raw === "string") return raw.trim().toLowerCase() === "true" || raw.trim() === "1";
  return false;
};

const ReserveRow = ({ reserve,
  onViewDetails,
  onPay,
  payingId }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format("jYYYY/jMM/jDD");
  };

  const getStatus = (reserve) => {
    const currentDate = new Date();
    const startDate = new Date(reserve.startDate);
    const endDate = new Date(reserve.endDate);

    if (currentDate < startDate)

      return {
        text: "در انتظار",
        className:
          "border-yellow-500 text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400",
      };

    if (currentDate >= startDate && currentDate <= endDate)
      return {
        text: "در حال برگزاری",
        className:
          "border-green-500 text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400",
      };

    return {
      text: "پایان یافته",
      className:
        "border-gray-400 text-gray-500 bg-gray-50 dark:bg-gray-700/30 dark:text-gray-400",
    };
  };

  const status = getStatus(reserve);

  return (
    <div className="flex flex-row-reverse items-center h-22 border-b border-[#F2F2F2] dark:border-gray-700 px-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-gray-100">

      <div className="w-16 text-center">
        <button
          onClick={() => onViewDetails(reserve)}
          className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
        >
          <Eye size={18} />
        </button>
      </div>

      <div className="flex-1 text-center">
        <span
          className={`px-4 py-1.5 rounded-full border text-xs ${reserve.accept
            ? "border-green-500 bg-green-50 text-green-600"
            : "border-red-500 bg-red-50 text-red-600"
            }`}
        >
          {reserve.accept ? "تایید شده" : "در انتظار تایید"}
        </span>
      </div>

      <div className="flex-1 text-center">
        <span
          className={`px-4 py-1.5 rounded-full border text-xs ${status.className}`}
        >
          {status.text}
        </span>
      </div>

    

      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {formatDate(reserve.endDate)}
      </div>

      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {formatDate(reserve.startDate)}
      </div>

      <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
        {reserve.teacher || "نامشخص"}
      </div>

      <div className="flex-1 text-left pl-4">
        <div className="flex items-center justify-start gap-3">
          {reserve.image ? (
            <img
              src={reserve.image}
              alt={reserve.courseName}
              className="w-17 h-10.5 rounded-lg object-cover"
            />
          ) : (
            <div className="w-17 h-10.5 rounded-lg bg-linear-to-br from-[#3E8D88] to-[#5BAFAA]" />
          )}

          <span className="font-semibold text-gray-900 dark:text-white">
            {reserve.courseName}
          </span>
        </div>
      </div>

    </div>
  );
};

const SearchResultCard = ({
  reserves,
  searchTerm,
  showSearchResults,
  onSelect,
  onClose,
}) => {
  if (!searchTerm.trim() || !showSearchResults || reserves.length === 0) return null;
  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#1A1A1A] rounded-xl shadow-lg dark:shadow-none border border-gray-200 dark:border-gray-700 z-50 max-h-80 overflow-y-auto">

      <div className="sticky top-0 bg-white dark:bg-[#1A1A1A] px-4 py-2 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {reserves.length} نتیجه یافت شد
        </span>

        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {reserves.map((reserve) => (
        <div
          key={reserve.id}
          onClick={() => onSelect(reserve)}
          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:bg-[#2A2A2A] dark:hover:bg-gray-800 cursor-pointer border-b border-gray-100 dark:border-gray-700 transition-colors"
        >
          {reserve.image ? (
            <img
              src={reserve.image}
              alt={reserve.courseName}
              className="w-12 h-8 rounded object-cover"
            />
          ) : (
            <div className="w-12 h-8 rounded bg-linear-to-br from-[#3E8D88] to-[#5BAFAA]" />
          )}

          <div className="flex-1">
            <p className="font-medium text-gray-800 dark:text-white text-sm">
              {reserve.courseName}
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              {reserve.teacher || "نامشخص"}
            </p>
          </div>

          <div className="text-left">
            <p className="text-sm font-bold text-[#3E8D88] dark:text-[#5BAFAA]">
              {new Intl.NumberFormat("fa-IR").format(
                reserve.price || 0
              )}{" "}
              تومان
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
const FilterModal = ({ isOpen, onClose, onApplyFilter, searchTerm, setSearchTerm, sortBy, setSortBy }) => {
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [localSortBy, setLocalSortBy] = useState(sortBy);

  useEffect(() => {
    setLocalSearchTerm(searchTerm);
    setLocalSortBy(sortBy);
  }, [searchTerm, sortBy]);

  if (!isOpen) return null;

  const handleApply = () => {
    onApplyFilter(localSearchTerm, localSortBy);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center">
      <div className="bg-white dark:bg-[#1A1A1A] w-full md:w-[500px] rounded-t-[32px] md:rounded-3xl p-5 transition-colors">

        <div className="flex justify-between items-center mb-6">
          <button
            onClick={onClose}
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
          >
            <X size={22} />
          </button>

          <h3 className="font-bold text-lg text-gray-900 dark:text-white">
            فیلتر رزروها
          </h3>
        </div>

        <div className="space-y-4">

          {/* Search */}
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

          {/* Sort */}
          <select
            value={localSortBy}
            onChange={(e) => setLocalSortBy(e.target.value)}
            className="w-full h-12 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-gray-900 dark:text-white px-4 outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
          >
            <option value="">مرتب سازی بر اساس</option>
            <option value="startDate">تاریخ شروع</option>
            <option value="price">قیمت</option>
            <option value="name">نام دوره</option>
          </select>

          {/* Button */}
          <button
            onClick={handleApply}
            className="w-full h-12 rounded-xl bg-[#B620FF] hover:bg-[#9B0EE1] text-white font-bold transition-colors"
          >
            اعمال فیلتر
          </button>

        </div>
      </div>
    </div>
  );
};

export default function Reserves() {
  const [selectedReserve, setSelectedReserve] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [reserves, setReserves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [userData, setUserData] = useState({});
  const itemsPerPage = 5;
  const [payingId, setPayingId] = useState(null);
  const { setPageTitle } = useOutletContext();
const [courseStatus, setCourseStatus] = useState(null);

  useEffect(() => {
    setPageTitle("رزروهای من");
  }, [setPageTitle]);

  useEffect(() => {
    fetchUserDetail();
    fetchReserves();
  }, []);

  const fetchUserDetail = async () => {
    try {
      const data = await GetUserDetail();
      setUserData(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchReserves = async () => {
    try {
      setLoading(true);
      const response = await GetMyCoursesReserve();

      // بعضی سرویس‌ها آرایه رو مستقیم برمی‌گردونن، بعضی داخل { data: [...] } یا { items: [...] }
      const data = Array.isArray(response)
        ? response
        : response?.data ?? response?.items ?? [];

      if (import.meta.env?.DEV) {
        // برای دیباگ ساختار واقعی پاسخ سرور - در صورت نیاز بررسی کن
        console.log("GetMyCoursesReserve raw response:", response);
      }
      console.log("datadata", data);

      const formattedData = data.map((item) => ({
        id: item.id || item.reserveId,
        courseName: item.courseName,
        price: item.price,
        startDate: item.startDate,
        endDate: item.endDate,
        teacher: item.teacher,
        image: item.image,
        userId: item.userId,
        reserveId: item.reserveId,
        insertDate: item.insertDate,
        accept: normalizeAccept(item),
        status: item.status,
        description: item.description,
        studentsCount: item.studentsCount,
      }));

      setReserves(formattedData);
      setError(null);
      setCurrentPage(1);
    } catch (err) {
      setError(err.message);
      console.error("Error loading reserves:", err);
    } finally {
      setLoading(false);
    }
  };
const getCourseStatus = (reserve) => {
  const currentDate = new Date();
  const startDate = new Date(reserve.startDate);
  const endDate = new Date(reserve.endDate);

  if (currentDate < startDate) {
    return "pending";
  }

  if (currentDate >= startDate && currentDate <= endDate) {
    return "running";
  }

  return "finished";
};
  const handleViewDetails = (reserve) => {
const status = getCourseStatus(reserve);

  setCourseStatus(status);
    setSelectedReserve(reserve);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedReserve(null);
  };

  const handleSearchSelect = (reserve) => {
    setSearchTerm(reserve.courseName);
    setShowSearchResults(false);
  };

  const handleApplyFilter = (newSearchTerm, newSortBy) => {
    setSearchTerm(newSearchTerm);
    setSortBy(newSortBy);
    setCurrentPage(1);
  };
  const handlePayment = async (reserve) => {
    console.log("Paying with:", { id: reserve.id, reserveId: reserve.reserveId, full: reserve });


    console.log("reserve", reserve);

    try {
      setPayingId(reserve.id);

      const response = await StepOneToPay({
        reserveId: reserve.reserveId || reserve.id,
      });

      localStorage.setItem(
        "paymentReserveId",
        reserve.reserveId || reserve.id
      );

      if (response?.link) {
        window.location.href = response.link;
      }
    } catch (error) {
      console.log(error);
    } finally {
      setPayingId(null);
    }
  };
  const filteredReserves = reserves.filter(reserve =>
    reserve.courseName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedReserves = [...filteredReserves].sort((a, b) => {
    if (sortBy === "startDate") return new Date(a.startDate) - new Date(b.startDate);
    if (sortBy === "price") return (a.price || 0) - (b.price || 0);
    if (sortBy === "name") return (a.courseName || "").localeCompare(b.courseName || "");
    return 0;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedReserves.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedReserves.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pageNumbers.push(i);
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) pageNumbers.push(i);
      } else {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pageNumbers.push(i);
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers;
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
          <button
            onClick={fetchReserves}
            className="px-4 py-2 bg-[#3E8D88] text-white rounded-lg"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen">
      <div className="mx-auto px-4">

        <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#F1F1F1] dark:border-gray-700 shadow-sm py-6">

          <div className="md:hidden px-4 mb-5">
            <button
              onClick={() => setIsFilterModalOpen(true)}
              className="bg-[#B620FF] text-white px-4 py-2 rounded-xl flex items-center gap-2"
            >
              <Search size={16} />
              فیلتر
            </button>
          </div>

          <div className="hidden md:flex gap-4 items-end mb-6 px-6">
            <div className="relative flex-1 max-w-70">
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
                    setCurrentPage(1);
                  }}
                  onFocus={() => setShowSearchResults(true)}
                  className="w-full h-12 pr-9 rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-black dark:text-white  pl-10 outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
                />

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                />

                {searchTerm && (
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setShowSearchResults(false);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <XCircle size={18} />
                  </button>
                )}
              </div>

          
            </div>

            <div>
              <label className="block font-semibold text-[#3E8D88] mb-1 text-center">
                مرتب سازی
              </label>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-[#F5F5F5] dark:bg-[#2A2A2A] text-black dark:text-white h-12 rounded-xl border border-[#E5E7EB] dark:border-gray-700 px-4 min-w-40"
              >
                <option value="">مرتب سازی بر اساس</option>
                <option value="startDate">تاریخ شروع</option>
                <option value="price">قیمت</option>
                <option value="name">نام دوره</option>
              </select>
            </div>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <div className="min-w-200">

              <div className="flex items-center flex-row-reverse bg-[#ECECEC] dark:bg-[#2A2A2A] text-[#6B7280] dark:text-gray-300 text-sm border-b border-[#F2F2F2] dark:border-gray-700 px-4">
                <div className="w-16 py-4"></div>
                <div className="flex-1 py-4 font-bold text-center">وضعیت ثبت نام</div>
                <div className="flex-1 py-4 font-bold text-center">تاریخ پایان</div>
                <div className="flex-1 py-4 font-bold text-center">تاریخ شروع</div>
                <div className="flex-1 py-4 font-bold text-center">نام استاد</div>
                <div className="flex-1 py-4 font-bold text-center">عکس و نام دوره</div>
              </div>

              <div>
                {currentItems.length > 0 ? (
                  currentItems.map((reserve) => (
                    <ReserveRow
                      key={reserve.id}
                      reserve={reserve}
                      onViewDetails={handleViewDetails}
                      onPay={handlePayment}
                      payingId={payingId}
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

          <div className="md:hidden px-3">
            {currentItems.length > 0 ? (
              currentItems.map((reserve) => (
                <div
                  key={reserve.id}
                  className="bg-white dark:bg-[#222222] rounded-3xl p-4 mb-4 shadow-sm border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3">

                    <button
                      onClick={() => handleViewDetails(reserve)}
                      className="text-gray-400 dark:text-gray-500"
                    >
                      <Eye size={18} />
                    </button>

                    <div className="flex-1">
                      <h3 className="font-bold text-black dark:text-white">
                        {reserve.courseName}
                      </h3>

                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {reserve.teacher}
                      </p>

                    

                      <span
                        className={`inline-block mt-2 px-3 py-1 rounded-full border text-[10px] ${reserve.accept
                          ? "border-green-500 bg-green-50 text-green-600"
                          : "border-red-500 bg-red-50 text-red-600"
                          }`}
                      >
                        {reserve.accept ? "تایید شده" : "در انتظار تایید"}
                      </span>
                    </div>

                    {reserve.image ? (
                      <img
                        src={reserve.image}
                        className="w-20 h-14 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="w-20 h-14 rounded-xl bg-[#3E8D88] dark:bg-[#2A2A2A]" />
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                هیچ دوره‌ای یافت نشد
              </div>
            )}
          </div>

          {sortedReserves.length > 0 && (
            <div className="flex justify-center items-center gap-3 mt-8">

              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-gray-700 flex items-center justify-center transition-colors ${currentPage === 1
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-50 dark:hover:bg-[#2A2A2A] text-[#808080] dark:text-gray-300"
                  }`}
              >
                <ChevronRight size={18} />
              </button>

              {getPageNumbers().map((page, index) =>
                page === "..." ? (
                  <span
                    key={index}
                    className="w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-500"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={index}
                    onClick={() => paginate(page)}
                    className={`w-10 h-10 rounded-lg transition-colors ${currentPage === page
                      ? "bg-[#3E8D88] text-white"
                      : "border border-[#D9D9D9] dark:border-gray-700 text-[#555] dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#2A2A2A]"
                      }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-gray-700 flex items-center justify-center transition-colors ${currentPage === totalPages
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-50 dark:hover:bg-[#2A2A2A] text-[#808080] dark:text-gray-300"
                  }`}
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
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <ReserveDetailModal
        reserve={selectedReserve}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onPay={handlePayment}
        payingId={payingId}
        courseStatus={courseStatus}
        accept={selectedReserve?.accept}
      />
    </div>
  );
}