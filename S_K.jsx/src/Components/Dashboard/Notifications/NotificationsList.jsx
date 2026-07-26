// NotificationsList.jsx
import { Eye, X, ChevronLeft, ChevronRight, Bell } from "lucide-react";
import { useState, useEffect } from "react";
import moment from "moment-jalaali";
import { useGetMyAlerts } from "../../../Hooks/useGetMyAlerts";
import { toast } from "react-toastify";
import { useSeeAlert } from "../../../Hooks/useSeeAlert";
import { useOutletContext } from "react-router-dom";


const NotificationRow = ({ item, onViewDetails }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format("jYYYY/jMM/jDD - HH:mm");
  };

  return (
    <div className="flex flex-row-reverse items-center h-16 border-b border-[#F2F2F2] dark:border-gray-700 px-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-gray-100">
      <div className="w-16 text-center">
        <button
          onClick={() => onViewDetails(item)}
          className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
        >
          <Eye size={18} />
        </button>
      </div>

      <div className="flex-1 text-center">
        <span
          className={`px-4 py-1.5 rounded-full border text-xs ${
            item.seen
              ? "border-orange-500 bg-orange-50 text-orange-600"
              : "border-green-500 bg-green-50 text-green-600"
          }`}
        >
          {item.seen ? "خوانده شده" : "خوانده نشده"}
        </span>
      </div>

      <div className="flex-[2] text-center text-gray-700 dark:text-gray-300">
        {formatDate(item.insertDate)}
      </div>
    </div>
  );
};

const NotificationDetailModal = ({ item, isOpen, onClose }) => {
  if (!isOpen || !item) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format("jYYYY/jMM/jDD - HH:mm");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center">
      <div className="bg-white dark:bg-[#1A1A1A] w-full md:w-[480px] rounded-t-[32px] md:rounded-3xl p-5 transition-colors">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={onClose}
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
          >
            <X size={22} />
          </button>

          <h3 className="font-bold text-lg text-gray-900 dark:text-white">
            جزئیات پیام
          </h3>
        </div>

        <div className="flex items-start gap-3 bg-[#F5F5F5] dark:bg-[#2A2A2A] rounded-2xl p-4">
          <div className="w-9 h-9 shrink-0 rounded-full bg-[#3E8D88]/10 flex items-center justify-center text-[#3E8D88] dark:text-[#5BAFAA]">
            <Bell size={18} />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-800 dark:text-gray-100 leading-relaxed">
              {item.message}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
              {formatDate(item.insertDate)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function NotificationsList() {
  const { data: alerts, isLoading, isError, error } = useGetMyAlerts();
  console.log("alerts", alerts);
  const { setPageTitle } = useOutletContext();

  useEffect(() => {
    setPageTitle("نوتیفیکیشن های من");
  }, [setPageTitle]);
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const { mutate: markAlertAsSeen, isPending } = useSeeAlert();


  useEffect(() => {
    if (Array.isArray(alerts)) setItems(alerts);
  }, [alerts]);

  const handleMarkAsSeen = (id) => {
 
console.log(444444);

    markAlertAsSeen(id, {
      onSuccess: () => {
        toast.success("پیام خوانده شد")
      },
      onError: (err) => {
        console.error(err);
      },
    });
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
    console.log(6666);
    
    if (!item.seen) handleMarkAsSeen(item.id);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(items.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);
    } else if (currentPage <= 3) {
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

    return pageNumbers;
  };

  if (isLoading) {
    return (
      <div dir="rtl" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3E8D88] mx-auto"></div>
          <p className="mt-4 text-gray-600">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div dir="rtl" className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">خطا: {error?.message || "خطای ناشناخته"}</p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen">
      <div className="mx-auto px-4">
        <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#F1F1F1] dark:border-gray-700 shadow-sm py-6">
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <div className="min-w-150">
              <div className="flex items-center flex-row-reverse bg-[#ECECEC] dark:bg-[#2A2A2A] text-[#6B7280] dark:text-gray-300 text-sm border-b border-[#F2F2F2] dark:border-gray-700 px-4">
                <div className="w-16 py-4"></div>
                <div className="flex-1 py-4 font-bold text-center">وضعیت</div>
                <div className="flex-[2] py-4 font-bold text-center">تاریخ</div>
              </div>

              <div>
                {currentItems.length > 0 ? (
                  currentItems.map((item) => (
                    <NotificationRow
                      key={item.id}
                      item={item}
                      onViewDetails={handleViewDetails}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    هیچ اعلانی یافت نشد
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile   */}
          <div className="md:hidden px-3">
            {currentItems.length > 0 ? (
              currentItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-[#222222] rounded-3xl p-4 mb-4 shadow-sm border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleViewDetails(item)}
                      className="text-gray-400 dark:text-gray-500"
                    >
                      <Eye size={18} />
                    </button>

                    <div className="flex-1">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {moment(new Date(item.insertDate)).format("jYYYY/jMM/jDD - HH:mm")}
                      </p>

                      <span
                        className={`inline-block mt-2 px-3 py-1 rounded-full border text-[10px] ${
                          item.seen
                            ? "border-orange-500 bg-orange-50 text-orange-600"
                            : "border-green-500 bg-green-50 text-green-600"
                        }`}
                      >
                        {item.seen ? "خوانده شده" : "خوانده نشده"}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                هیچ اعلانی یافت نشد
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="flex justify-center items-center gap-3 mt-8">
              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-gray-700 flex items-center justify-center transition-colors ${
                  currentPage === 1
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
                    className={`w-10 h-10 rounded-lg transition-colors ${
                      currentPage === page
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
                className={`w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-gray-700 flex items-center justify-center transition-colors ${
                  currentPage === totalPages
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

      <NotificationDetailModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}