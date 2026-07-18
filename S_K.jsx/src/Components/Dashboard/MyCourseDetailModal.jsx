// MyCourseDetailModal.jsx
import { X, GraduationCap, Users, Calendar } from "lucide-react";
import moment from "moment-jalaali";


const MyCourseDetailModal = ({ item, isOpen, onClose, onPay, payingId,courseStatus }) => {
  if (!isOpen || !item) return null;

  const course = item.course || {};
  const teacher = course.teacher || {};

  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format("jYYYY/jMM/jDD");
  };

  const courseName = course.title || item.courseTitle;
  const image = course.imageAddress || course.tumbImageAddress || item.tumbImageAddress;
  const price = item.cost ?? course.cost;
  const description = item.desc || course.describe;
  const teacherName =
    [teacher.fName, teacher.lName].filter(Boolean).join(" ") || item.fullName || "نامشخص";
  const capacity = course.capacity;
  const startDate = course.startTime;
  const endDate = course.endTime;

  const isPaid = item.paymentStatus === "پرداخت شده";
  const payKey = item.reserveId || item.id;
  const isPayingThis = payingId === payKey;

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

          <div className="flex flex-col md:flex-row justify-between gap-3 mt-5">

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
                 
                  onClick={() => onPay(item)}
                  className={`w-full h-12 rounded-xl font-bold transition-colors bg-[#3E8D88] hover:bg-[#337873] text-white`}
                >
                  پرداخت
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

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 text-center pt-4">

            <div>
              <p className="text-[#3E8D88] text-sm font-bold mb-1">
                مدرس
              </p>

              <div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300 text-sm">
                <GraduationCap />
                <span>{teacherName}</span>
              </div>
            </div>

            <div>
              <p className="text-[#3E8D88] text-sm font-bold mb-1">
                ظرفیت دوره
              </p>

              <div className="flex items-center justify-center gap-1 text-gray-700 dark:text-gray-300 text-sm">
                <Users />
                <span>{capacity ?? "نامشخص"} نفر</span>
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

export default MyCourseDetailModal;