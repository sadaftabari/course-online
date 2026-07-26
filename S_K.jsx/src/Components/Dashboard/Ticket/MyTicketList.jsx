// MyTicketList.jsx
import { Eye, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import moment from "moment-jalaali";
import { useGetAllTicketsMineUser } from "../../../Hooks/useGetAllTicketsMineUser";
import CreateTicketModal from "./CreateTicketModal";

const TicketRow = ({ item, onViewDetails }) => {
    const formatDate = (dateString) => {
        if (!dateString) return "نامشخص";
        const date = new Date(dateString);
        return moment(date).format("jYYYY/jMM/jDD - HH:mm");
    };

    const isAccepted = item.supporterId !== null;
    return (
        <div className="flex flex-row-reverse items-center h-20 border-b border-[#F2F2F2] dark:border-gray-700 px-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-900 dark:text-gray-100">
            <div className="w-16 text-center">
                {isAccepted ? (
                    <button
                        onClick={() => onViewDetails(item)}
                        className="text-[#9CA3AF] hover:text-[#3E8D88] dark:hover:text-[#5BAFAA] transition-colors"
                    >
                        <Eye size={18} />
                    </button>
                ) : (
                    <span className="text-xs text-gray-400 whitespace-nowrap">
                       تاییذ نشده
                    </span>
                )}
            </div>

            <div className="flex-1 text-center">
                <span
                    className={`px-4 py-1.5 rounded-full border text-xs ${isAccepted
                        ? "border-green-500 bg-green-50 text-green-600"
                        : "border-orange-500 bg-orange-50 text-orange-600"
                        }`}
                >
                    {isAccepted ? "تایید شده" : "در حال بررسی"}
                </span>
            </div>

            <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
                {formatDate(item.updateDate)}
            </div>

            <div className="flex-1 text-center text-gray-700 dark:text-gray-300">
                {formatDate(item.insetDate)}
            </div>

            <div className="flex-[2] text-center text-gray-700 dark:text-gray-300 truncate px-2">
                {item.describe}
            </div>

            <div className="flex-1 text-right pr-2">
                <span className="font-semibold text-gray-900 dark:text-white">
                    {item.problem}
                </span>
            </div>
        </div>
    );
};

export default function MyTicketList() {
    const navigate = useNavigate();
    const [pageNumber, setPageNumber] = useState(0);
    const [perPage, setPerPage] = useState(10);
    const [openModal, setOpenModal] = useState(false);
    const { data, isLoading, isError } = useGetAllTicketsMineUser({
        pageNumber,
        perPage,
    });
    console.log(data);
  const { setPageTitle } = useOutletContext();

  useEffect(() => {
    setPageTitle("تیکت های من");
  }, [setPageTitle]);
    const tickets = Array.isArray(data) ? data : data?.items ?? data?.list ?? [];
    const totalCount = Array.isArray(data)
        ? undefined
        : data?.totalCount ?? data?.total ?? undefined;

    const totalPages =
        totalCount !== undefined
            ? Math.max(1, Math.ceil(totalCount / perPage))
            : tickets.length < perPage
                ? pageNumber + 1
                : pageNumber + 2;

    const handleViewDetails = (item) => {


        navigate(`/dashboard/TicketChat/${item.id}`);
    };


    const paginate = (page) => {
        if (page < 0 || page > totalPages - 1) return;
        setPageNumber(page);
    };

    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxVisible = 10;
        const current = pageNumber + 1;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);
        } else if (current <= 3) {
            for (let i = 1; i <= 4; i++) pageNumbers.push(i);
            pageNumbers.push("...");
            pageNumbers.push(totalPages);
        } else if (current >= totalPages - 2) {
            pageNumbers.push(1);
            pageNumbers.push("...");
            for (let i = totalPages - 3; i <= totalPages; i++) pageNumbers.push(i);
        } else {
            pageNumbers.push(1);
            pageNumbers.push("...");
            for (let i = current - 1; i <= current + 1; i++) pageNumbers.push(i);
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
                <div className="text-center">
                    <p className="text-red-500 mb-4">خطا در دریافت تیکت‌ها</p>
                </div>
            </div>
        );
    }

    return (
        <div dir="rtl" className="min-h-screen">
            <div className="mx-auto px-4">
                <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#F1F1F1] dark:border-gray-700 shadow-sm py-6">
                    <div className="flex justify-between items-center mb-6 px-6">
                        <button
                            onClick={() => setOpenModal(true)}
                            className="bg-[#3E8D88] hover:bg-[#327773] text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-semibold transition-colors"
                        >
                            <Plus size={18} />
                            ایجاد تیکت
                        </button>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block overflow-x-auto">
                        <div className="min-w-200">
                            <div className="flex items-center flex-row-reverse bg-[#ECECEC] dark:bg-[#2A2A2A] text-[#6B7280] dark:text-gray-300 text-sm border-b border-[#F2F2F2] dark:border-gray-700 px-4">
                                <div className="w-16 py-4"></div>
                                <div className="flex-1 py-4 font-bold text-center">وضعیت</div>
                                <div className="flex-1 py-4 font-bold text-center">تاریخ بروزرسانی</div>
                                <div className="flex-1 py-4 font-bold text-center">تاریخ ثبت</div>
                                <div className="flex-[2] py-4 font-bold text-center">توضیحات</div>
                                <div className="flex-1 py-4 font-bold text-center">موضوع</div>
                            </div>

                            <div>
                                {tickets.length > 0 ? (
                                    tickets.map((item) => (
                                        <TicketRow
                                            key={item.id}
                                            item={item}
                                            onViewDetails={handleViewDetails}
                                        />
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                        هیچ تیکتی یافت نشد
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Mobile cards */}
                    <div className="md:hidden px-3">
                        {tickets.length > 0 ? (
                            tickets.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white dark:bg-[#222222] rounded-3xl p-4 mb-4 shadow-sm border border-gray-100 dark:border-gray-700"
                                >
                                    <div className="flex items-start gap-3">
                                        <button
                                            onClick={() => handleViewDetails(item)}
                                            className="text-gray-400 dark:text-gray-500 mt-1"
                                        >
                                            <Eye size={18} />
                                        </button>

                                        <div className="flex-1">
                                            <h3 className="font-bold text-black dark:text-white">
                                                {item.problem}
                                            </h3>

                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                                                {item.describe}
                                            </p>

                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                                ثبت: {moment(new Date(item.insetDate)).format("jYYYY/jMM/jDD")}
                                            </p>

                                            <div className="flex items-center gap-2 mt-2">
                                                <span
                                                    className={`inline-block px-3 py-1 rounded-full border text-[10px] ${item.supporterId
                                                        ? "border-green-500 bg-green-50 text-green-600"
                                                        : "border-orange-500 bg-orange-50 text-orange-600"}`}
                                                >
                                                    {item.supporterId ? "تایید شده" : "در حال بررسی"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                هیچ تیکتی یافت نشد
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {tickets.length > 0 && (
                        <div className="flex justify-center items-center gap-3 mt-8">
                            <button
                                onClick={() => paginate(pageNumber - 1)}
                                disabled={pageNumber === 0}
                                className={`w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-gray-700 flex items-center justify-center transition-colors ${pageNumber === 0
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
                                        onClick={() => paginate(page - 1)}
                                        className={`w-10 h-10 rounded-lg transition-colors ${pageNumber === page - 1
                                            ? "bg-[#3E8D88] text-white"
                                            : "border border-[#D9D9D9] dark:border-gray-700 text-[#555] dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#2A2A2A]"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                )
                            )}

                            <button
                                onClick={() => paginate(pageNumber + 1)}
                                disabled={pageNumber >= totalPages - 1}
                                className={`w-10 h-10 rounded-lg border border-[#D9D9D9] dark:border-gray-700 flex items-center justify-center transition-colors ${pageNumber >= totalPages - 1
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
            <CreateTicketModal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                onSuccess={(ticket) => {
                    console.log(ticket);

               
                }}
            />
        </div>
    );
}