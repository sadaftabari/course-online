// ReserveDetailModal.jsx
import { useState, useEffect } from "react";
import { X, ThumbsUp, ThumbsDown, GraduationCap, User, Calendar } from "lucide-react";
import moment from "moment-jalaali";
import { GetCoursesById } from "../../Services/GetCoursesById";

const ReserveDetailModal = ({ reserve, isOpen, onClose, onPay, payingId, courseStatus, accept }) => {
  const [course, setCourse] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  console.log("accept", accept);
  console.log("reserve", reserve);
  console.log("courseStatus", courseStatus);
  const isNotAccepted = !reserve?.accept;
  const isFinished = courseStatus === "finished";

  useEffect(() => {
    console.log(4);

    if (!isOpen || !reserve?.courseId) {
      setCourse(null);
      return;
    }

    const fetchCourse = async () => {
      try {
        setDetailLoading(true);
        const data = await GetCoursesById(reserve.courseId);
        setCourse(data);
      } catch (error) {
        console.error("خطا در دریافت جزئیات دوره:", error);
        setCourse(null);

      } finally {
        setDetailLoading(false);
        console.log(45);

      }
    };

    fetchCourse();
  }, [reserve, isOpen]);

  if (!isOpen || !reserve) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format("jYYYY/jMM/jDD");
  };

  // دیتای دوره اگر لود شده باشه اولویت داره، وگرنه از reserve (اطلاعات مینیمال قبلی) استفاده می‌شه
  const courseName = course?.title || reserve.courseName;
  const image = course?.imageAddress || course?.tumbImageAddress || reserve.image;
  const price = course?.cost ?? reserve.price;
  const description = course?.describe || reserve.description;
  const teacher = course?.teacherName || reserve.teacher;
  const studentsCount = course?.studentCount ?? reserve.studentsCount;
  const startDate = course?.startTime || reserve.startDate;
  const endDate = course?.endTime || reserve.endDate;
  const likeCount = course?.likeCount ?? 0;
  const dissLikeCount = course?.dissLikeCount ?? 0;

  const isPaid = !!reserve.accept;
  const isPayingThis = payingId === reserve.id;
  const expire = !!reserve.accept;


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl w-[92vw] md:w-[670px] max-h-[90vh] overflow-y-auto relative shadow-xl dark:shadow-none border border-transparent dark:border-gray-700">

        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="p-5 pt-6">

          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            {courseName}
          </h2>

          <div className="w-full h-[180px] md:h-[300px] rounded-3xl overflow-hidden bg-amber-300 dark:bg-gray-800 text-center">
            {image && (
              <img
                src={image}
                alt={courseName}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {detailLoading && (
            <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-3">
              در حال بارگذاری جزئیات دوره...
            </p>
          )}

          <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-3">

            <div className="flex items-center gap-3">
              <button className="bg-purple-600 mt-2 hover:bg-purple-700 text-white px-8 py-2 rounded-full text-sm font-medium">
                مشاهده جزئیات دوره
              </button>
            </div>

            <div className="flex items-center gap-4 flex-row-reverse text-gray-700 dark:text-gray-300">

              <div className="flex items-center gap-1">
                <ThumbsDown />
                <span>{new Intl.NumberFormat("fa-IR").format(dissLikeCount)}</span>
              </div>

              <div className="flex items-center gap-1 text-green-500 dark:text-green-400">
                <ThumbsUp />
                <span>{new Intl.NumberFormat("fa-IR").format(likeCount)}</span>
              </div>

              <span className="text-sm font-medium">
                از دوره راضی بودی؟
              </span>

            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-3">

            <div className="text-right flex">
              <p className="font-bold text-gray-700 dark:text-gray-300 mb-1">
                قیمت دوره
              </p>

              <p className="font-extrabold text-xl text-gray-900 dark:text-white">
                {new Intl.NumberFormat("fa-IR").format(price || 0)}

                <span className="text-purple-600 mr-1 text-sm">
                  تومان
                </span>
              </p>
            </div>

            <div className="flex items-center gap-5 flex-row-reverse">





              <div className="text-center">
                <p className="font-bold text-gray-700 dark:text-gray-300 mb-1">
                  وضعیت پرداخت
                </p>

                <button
                  disabled={isNotAccepted}
                  onClick={() => onPay(reserve)}
                  className={`w-full h-12 rounded-xl font-bold transition-colors ${isNotAccepted
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-[#3E8D88] hover:bg-[#337873] text-white"
                    }`}
                >
                 {isNotAccepted
                      ? "برای پرداخت باید دوره تأیید شود"
                      : "پرداخت"}
                </button>
              </div>

            </div>
          </div>

          <div className="my-5">
            <h4 className="text-[#3E8D88] font-bold mb-2">
              توضیحات مختصر
            </h4>

            <p className="text-gray-700 dark:text-gray-300 leading-8 text-sm">
              {description || "توضیحاتی برای این دوره ثبت نشده است."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 text-center pt-4">

            <div>
              <p className="text-[#3E8D88] text-sm font-bold mb-1">
                مدرس
              </p>

              <div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300 text-sm">
                <GraduationCap />
                <span>{teacher || "نامشخص"}</span>
              </div>
            </div>

            <div>
              <p className="text-[#3E8D88] text-sm font-bold mb-1">
                تعداد دانشجویان
              </p>

              <div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300 text-sm">
                <User />
                <span>{studentsCount || 0} دانشجو</span>
              </div>
            </div>

            <div className="col-span-1 sm:col-span-2 md:col-span-1 flex items-center justify-center flex-col">

              <p className="text-[#3E8D88] text-sm font-bold mb-1">
                تاریخ شروع-پایان
              </p>

              <div className="flex gap-2">
                <Calendar className="text-gray-700 dark:text-gray-300" />

                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  {formatDate(startDate)} - {formatDate(endDate)}
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ReserveDetailModal;