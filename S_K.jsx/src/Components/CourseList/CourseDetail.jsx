import {
  Bookmark,
  Calendar,
  CheckCheck,
  DollarSign,
  Eye,
  Flag,
  Heart,
  Link2,
  ListFilter,
  PenTool,
  Star,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import NewsDetailsSkeleton from "../Skeletons/NewsDetailsSkeleton";
import { toast } from "react-toastify";
import { GetCoursesById } from "../../Services/GetCoursesById";
import NewsCommentCard from "../News/NewsCommentCard";
import { GetRepliesCourseComments } from "../../Services/GetRepliesCourseComments";
import { PostCourseLike } from "../../Services/PostCourseLike";
import { PostCourseDissLike } from "../../Services/PostCourseDissLike";
import { deleteCourseLike } from "../../Services/deleteCourseLike";
import { PostCourseRate } from "../../Services/PostCourseRate";
import { GetCourses } from "../../Services/GetCourses";
import RelatedCourse from "./RelatedCourses";
import { PostCourseComment } from "../../Services/PostCourseComment";
import { postCourseReserve } from "../../Services/postCourseReserve";
import CommentCardunaccept from "../global/CommentCardunaccept";
import { PostCourseReply } from "../../Services/PostCourseReply";
import { deleteCourseDissLike } from "../../Services/deleteCourseDissLike";
import { postCourseFavo } from "../../Services/postCourseFavo";
import { deleteCourseFavo } from "../../Services/deleteCourseFavo";
import { DeleteCourseReserve } from "../../Services/DeleteCourseReserve";
import { GetCourseComments } from "../../Services/GetCourseComments";
import { GetMyCoursesComments } from "../../Services/GetMyCoursesComments";
import edjsHTML from "editorjs-html";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const parser = edjsHTML();


  const [course, setCourse] = useState({});
  const [courseList, setCourseList] = useState([]);
  const [comments, setComments] = useState([]);
  const [pendingComments, setPendingComments] = useState([]);
  const [repliesMap, setRepliesMap] = useState({});
  const [isLikeLoading, setIsLikeLoading] = useState(false);
  const [isFavoLoading, setIsFavoLoading] = useState(false);
  const [isReserveLoading, setIsReserveLoading] = useState(false);

  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [hover, setHover] = useState(0);
  const [rating, setRating] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  const token = localStorage.getItem("jwt");
  const visibleApproved = showAll ? comments : comments.slice(0, 2);
  const visiblePending = showAll ? pendingComments : pendingComments.slice(0, 2);
  const hasRated = course?.currentUserSetRate || course?.currentUserRateNumber > 0;
  const [addReplyLoading, setAddReplyLoading] = useState(false);
  const userdata = JSON.parse(localStorage.getItem("userdata"));


  const submitRating = async (rate) => {
    if (!token) {
      setShowLoginModal(true);
      return;

    }
    try {
      await PostCourseRate(id, rate);
      setRating(rate);
      const data = await GetCoursesById(id);
      setCourse(data);
      toast.success("امتیاز شما ثبت شد");
    } catch (error) {
      toast.error("خطا در ثبت امتیاز");
    }
  };

  const handleLike = async () => {
    if (!token) {
      setShowLoginModal(true);
      return;
    }
    try {
      setIsLikeLoading(true)
      if (course.userIsLiked) {
        await deleteCourseLike(course.userLikedId);
      } else {
        await PostCourseLike(id);
      }
      const data = await GetCoursesById(id);
      setCourse(data);
    } catch (error) {
      console.log(error);
    }
    finally {
      setIsLikeLoading(false)
    }
  };

  const handleDislike = async () => {
    console.log(12, course);

    if (!token) {
      setShowLoginModal(true);
      return;
    }
    try {
      setIsLikeLoading(true)

      if (course.userIsDissLike) {
        await deleteCourseDissLike(course.userDissLikeId);
      } else {
        await PostCourseDissLike(id);
      }



      const data = await GetCoursesById(id);
      setCourse(data);
    } catch (error) {
      console.log(error);
    }
    finally {
      setIsLikeLoading(false)
    }
  };

  const handleComment = async ({ title, describe }) => {
    try {
      console.log("📤 در حال ارسال کامنت:", { title, describe, courseId: id });

      const postResult = await PostCourseComment({
        title,
        describe,
        courseId: id,
      });

      console.log("✅ پاسخ سرور بعد از پست کامنت:", postResult);

      toast.success("کامنت ثبت شد");

      await fetchComments();
    } catch (err) {
      console.log("❌ خطا در پست کامنت:", err);
      toast.error("خطا در ثبت کامنت");
    }
  };
  const handleAddReserve = async () => {
    if (!token) {
      setShowLoginModal(true);
      return;

    }
    try {

      setIsReserveLoading(true);
      if (course.isCourseReseve
      ) {
        console.log(6767);

        await DeleteCourseReserve(id);
      } else {

        await postCourseReserve(id);
      }
      const data = await GetCoursesById(id);
      setCourse(data);
      toast.success("رزرو ثبت شد");
      setOpenModal(true);
    } catch (error) {
      console.log(error);
      toast.error("رزرو با خطا مواجه شد");
    }
    finally {
      setIsReserveLoading(false);
    }
  };



  const handleAddToFavo = async () => {

    if (!token) {
      setShowLoginModal(true);
      return;

    }
    try {
      setIsFavoLoading(true);
      if (course.userFavorite
      ) {
        await deleteCourseFavo(course.userFavoriteId);
      } else {

        await postCourseFavo(id);
      }
      const data = await GetCoursesById(id);
      setCourse(data);
    } catch (error) {
      console.log(error);
      toast.error("رزرو با خطا مواجه شد");
    }
    finally {
      setIsFavoLoading(false);
    }
  };


  const handleReply = async ({ title, describe, commentId }) => {

    setAddReplyLoading(true)

    try {
      await PostCourseReply({ title, describe, commentId, courseId: id });

      const data = await GetRepliesCourseComments(id, commentId);
      setRepliesMap((prev) => ({ ...prev, [commentId]: data }));
      toast.success("پاسخ ثبت شد");
    } catch (err) {
      toast.error("خطا در ثبت پاسخ");
    }
    finally {
      setAddReplyLoading(false)
    }
  };



  const fetchReplies = async (commentId) => {
    try {
      const data = await GetRepliesCourseComments(id, commentId);
      // const savedPendingreply = JSON.parse(localStorage.getItem("pendingReplies")) || [];
      setRepliesMap((prev) => ({ ...prev, [commentId]: data }));
      // setPendingReplies(savedPendingreply);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const data = await GetCoursesById(id);
      console.log("data", data);


      setCourse(data);
      setRating(data.currentUserRateNumber ?? 0);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllCourse = async () => {
    try {
      const data = await GetCourses({});
      setCourseList(data.courseFilterDtos);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchComments = async () => {
    try {
      const commentsData = await GetCourseComments(id);
      const myCommentsData = await GetMyCoursesComments();



      const sortedComments = [...(commentsData || [])].sort(
        (a, b) => new Date(b.insertDate) - new Date(a.insertDate)
      );
      setComments(sortedComments);

      const myPendingForThisCourse = (myCommentsData.myCommentsDtos || []).filter(
        (c) =>
          String(c.courseId) === String(id) &&
          !c.accept &&
          !c.parentId
      );

      console.log("🟡 بعد از فیلتر courseId/accept/parentId:", myPendingForThisCourse);

      const mappedPending = myPendingForThisCourse
        .map((c) => ({
          id: c.id,
          tempId: c.id,
          title: c.title,
          describe: c.describe,
          insertDate: c.date,
          courseId: c.courseId,
          isTemp: true,
        }))
        .sort((a, b) => new Date(b.insertDate) - new Date(a.insertDate));

      console.log("🟢 pendingComments نهایی که ست میشه:", mappedPending);

      setPendingComments(mappedPending);
    } catch (error) {
      console.log("❌ خطا در fetchComments:", error);
    }
  };
  useEffect(() => {

    fetchComments();
  }, [id]);

  useEffect(() => {
    fetchCourse();
    console.log("course", course);

    fetchAllCourse();
  }, [id]);

  if (loading) {
    return <NewsDetailsSkeleton />;
  }


  let html = "توضیحی ثبت نشده است";

  try {
    if (course?.describe) {
      const data = JSON.parse(course.describe);
      html = parser.parse(data);
    }
  } catch (err) {
    html = course?.describe || "توضیحی ثبت نشده است";
  }
  return (
    <div className="px-2 sm:px-0">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mt-5 lg:mt-10">
        <div className="w-full lg:w-[30%] flex gap-5 flex-col order-2 md:order-1">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040] hidden md:block">
            <h3 className="text-[#9B0EE1] font-bold text-[18px] text-right">
              مشخصات دوره
            </h3>

            <div className="border-t border-[#EAEAEA] dark:border-gray-700 mt-5 pt-5">
              <div className="flex flex-col gap-6">
                <div className="flex flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <Eye size={20} color="#808080" />
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">تعداد دانشجویان</span>
                  </div>
                  <span className="bg-[#DDF3EF] dark:bg-[#0f2a26] text-[#3C8B85] dark:text-[#4FD1C5] px-4 py-1 rounded-full text-sm">
                    {(course?.studentCount || 0).toLocaleString("fa-IR")}
                  </span>
                </div>

                {/* دسته بندی */}
                <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">دسته بندی</span>
                    <ListFilter size={20} color="#808080" />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1">
                    {course.courseTech?.length > 0 ? (
                      course.courseTech.map((t, index) => (
                        <span key={index} className="bg-[#F6D9FF] dark:bg-[#2a1230] text-[#9B0EE1] dark:text-[#d07cff] px-4 py-1 rounded-full text-sm">
                          {t.tech.techName}
                        </span>
                      ))
                    ) : (
                      <span className="bg-[#F6D9FF] dark:bg-[#2a1230] text-[#9B0EE1] dark:text-[#d07cff] px-4 py-1 rounded-full text-sm">-</span>
                    )}
                  </div>
                </div>

                {/* ظرفیت دوره */}
                <div className="flex justify-between items-end gap-2">

                  <div className="w-full">
                    <div className="flex flex-col sm:flex-row justify-between gap-1 mb-2 text-sm">
                      <span className="text-[#3C8B85] dark:text-[#4FD1C5]">
                        {(course?.studentCount || 0).toLocaleString("fa-IR")} نفر
                      </span>

                      <span className="text-[#4B4B4B] dark:text-gray-300">
                        ظرفیت {(course?.capacity || 0).toLocaleString("fa-IR")} نفر
                      </span>
                    </div>

                    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#9B0EE1] dark:bg-[#d07cff] rounded-full transition-all duration-500"
                        style={{
                          width: `${((course?.studentCount || 0) /
                            (course.capacity || 1)) *
                            100
                            }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* تاریخ شروع و پایان */}
                <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">تاریخ شروع و پایان دوره</span>
                    <Calendar size={20} color="#808080" />
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2">
                    <span className="text-[#3C8B85] dark:text-[#4FD1C5]">{new Date(course.endTime).toLocaleDateString("fa-IR")}</span>
                    <span className="text-[#3C8B85] dark:text-[#4FD1C5] hidden sm:inline">&lt;-----</span>
                    <span className="text-[#3C8B85] dark:text-[#4FD1C5]">{new Date(course.startTime).toLocaleDateString("fa-IR")}</span>
                  </div>
                </div>

                {/* وضعیت دوره */}
                <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">وضعیت دوره</span>
                    <Flag size={20} color="#808080" />
                  </div>
                  <span className="bg-[#3C8B8526] dark:bg-[#0f2a26] text-[#3C8B85] dark:text-[#4FD1C5] px-4 py-1 rounded-full text-sm">
                    {course?.isExpire
                      ? "منقضی شده"
                      : !course?.isActive
                        ? "غیرفعال"
                        : course?.courseStatusName === "active"
                          ? "فعال"
                          : "نامشخص"}
                  </span>
                </div>

                {/* قیمت */}
                <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">قیمت</span>
                    <DollarSign size={20} color="#808080" />
                  </div>
                  <div className="flex items-center">


                    <span className="font-bold text-2xl sm:text-3xl rounded-full text-[#2D2D2D] dark:text-gray-100">
                      {(course?.cost).toLocaleString("fa-IR")}

                    </span>
                    <span className="text-[#9B0EE1] dark:text-[#d07cff] font-bold ml-3">تومان</span>
                  </div>

                </div>

                <button className="w-full h-14 border-2 border-[#9B0EE1] dark:border-[#d07cff] bg-[#9B0EE1] dark:bg-[#9B0EE1] rounded-2xl text-white font-bold text-xl flex items-center justify-center gap-3">
                  شرکت در دوره
                </button>
              </div>
            </div>

            {/* مشخصات استاد */}
            <div className="border-t border-[#EAEAEA] dark:border-gray-700 mt-7 pt-5">
              <h4 className="text-[#3C8B85] dark:text-[#4FD1C5] font-bold text-right mb-5">مشخصات استاد دوره</h4>
              <div className="flex flex-col sm:flex-row-reverse items-start sm:items-center justify-between gap-3">
                <div className="flex flex-row-reverse">
                  <div className="w-14 h-14 rounded-full bg-cover bg-center bg-[#D9D9D9] dark:bg-gray-700" />
                  <div className="text-right flex-1 mr-3">
                    <div className="flex flex-row-reverse items-center gap-2">
                      <PenTool size={16} color="#808080" />
                      <span className="font-semibold text-[#4B4B4B] dark:text-gray-300">استاد پورمرادی</span>
                    </div>
                    <p className="text-[#4B4B4B] dark:text-gray-400 text-sm mt-2">برنامه نویس خفن و دیزاینر حرفه ای</p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-2 text-[#4B4B4B] dark:text-gray-400 text-sm">
                  <Calendar size={14} />
                  <span>12 دوره</span>
                </div>
              </div>
            </div>
          </div>

          {/* دوره‌های مرتبط */}
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[28px] p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040]">
            <div className="flex flex-row-reverse justify-between items-center">
              <h2 className="text-[#3C8B85] dark:text-[#4FD1C5] text-[28px] font-bold">دوره های مرتبط</h2>
              <button
                className="text-[#2D9CDB] dark:text-[#5BB8F0] text-lg"
                onClick={() =>
                  setVisibleCount((prev) =>
                    prev >= courseList.length ? 3 : prev + 3
                  )
                }
              >
                {visibleCount >= courseList.length ? "نمایش کمتر" : "دوره های بیشتر"}
              </button>
            </div>
            <div className="border-t border-[#E5E5E5] dark:border-gray-700 mt-5 pt-6 max-h-175 overflow-y-auto">
              <div className="flex flex-col gap-6">
                {courseList?.slice(0, visibleCount).map((course) => (
                  <RelatedCourse key={course.courseId} course={course} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ستون راست */}
        <div className="w-full md:w-[70%] flex flex-col gap-3 order-1 md:order-2">
          <div className="flex flex-col  sm:flex-row-reverse justify-between sm:items-center gap-3 md:order0">
            <div className="text-2xl sm:text-[28px] font-bold text-right">{course.title}</div>
            <div className="flex gap-1 items-center self-end sm:self-auto">
              <Star fill="#FFD700" color="#FFD700" size={18} />
              <span>{(course.courseRate || 0).toFixed(1)}</span>
            </div>
          </div>
          <div className="text-right mb-3">{course.googleTitle}</div>
          <div className="bg-white rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] md:hidden">
            <h3 className="text-[#9B0EE1] font-bold text-[18px] text-right">
              مشخصات دوره
            </h3>

            <div className="border-t border-[#EAEAEA] mt-5 pt-5">
              <div className="flex flex-col gap-6">
                <div className="flex flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <Eye size={20} color="#808080" />
                    <span className="text-[#4B4B4B] font-semibold">تعداد دانشجویان</span>
                  </div>
                  <span className="bg-[#DDF3EF] text-[#3C8B85] px-4 py-1 rounded-full text-sm">
                    {(course?.studentCount || 0).toLocaleString("fa-IR")}
                  </span>
                </div>

                {/* دسته بندی */}
                <div className="flex flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] font-semibold">دسته بندی</span>
                    <ListFilter size={20} color="#808080" />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1">
                    {course.courseTech?.length > 0 ? (
                      course.courseTech.map((t, index) => (
                        <span key={index} className="bg-[#F6D9FF] text-[#9B0EE1] px-4 py-1 rounded-full text-sm">
                          {t.tech.techName}
                        </span>
                      ))
                    ) : (
                      <span className="bg-[#F6D9FF] text-[#9B0EE1] px-4 py-1 rounded-full text-sm">-</span>
                    )}
                  </div>
                </div>

                {/* ظرفیت دوره */}
                <div className="flex justify-between items-end gap-2">

                  <div className="w-full">
                    <div className="flex flex-row justify-between gap-1 mb-2 text-sm">
                      <span className="text-[#3C8B85]">
                        {(course?.studentCount || 0).toLocaleString("fa-IR")} نفر
                      </span>

                      <span className="text-[#4B4B4B]">
                        ظرفیت {(course?.capacity || 0).toLocaleString("fa-IR")} نفر
                      </span>
                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#9B0EE1] rounded-full transition-all duration-500"
                        style={{
                          width: `${((course.studentCount || 0) /
                            (course.capacity || 1)) *
                            100
                            }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* تاریخ شروع و پایان */}
                <div className="flex flex-col sm:flex-row-reverse justify-between items-end sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] font-semibold">تاریخ شروع و پایان دوره</span>
                    <Calendar size={20} color="#808080" />
                  </div>
                  <div className="flex flex-row items-start sm:items-center gap-1 sm:gap-2">
                    <span className="text-[#3C8B85]">{new Date(course.endTime).toLocaleDateString("fa-IR")}</span>
                    <span className="text-[#3C8B85]">&lt;-----</span>
                    <span className="text-[#3C8B85]">{new Date(course.startTime).toLocaleDateString("fa-IR")}</span>
                  </div>
                </div>

                {/* وضعیت دوره */}
                <div className="flex flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] font-semibold">وضعیت دوره</span>
                    <Flag size={20} color="#808080" />
                  </div>
                  <span className="bg-[#3C8B8526] text-[#3C8B85] px-4 py-1 rounded-full text-sm">
                    {course?.isExpire
                      ? "منقضی شده"
                      : !course?.isActive
                        ? "غیرفعال"
                        : course?.courseStatusName === "active"
                          ? "فعال"
                          : "نامشخص"}
                  </span>
                </div>

                {/* قیمت */}
                <div className="flex flex-row-reverse justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] font-semibold">قیمت</span>
                    <DollarSign size={20} color="#808080" />
                  </div>
                  <div className="flex items-center">


                    <span className="font-bold text-2xl sm:text-3xl rounded-full">
                      {(course?.cost).toLocaleString("fa-IR")}

                    </span>
                    <span className="text-[#9B0EE1] font-bold ml-3">تومان</span>
                  </div>

                </div>

                <button className="w-full h-14 border-2 bg-[#9B0EE1] rounded-2xl text-white font-bold text-xl flex items-center justify-center gap-3">
                  شرکت در دوره
                </button>
              </div>
            </div>

            {/* مشخصات استاد */}
            <div className="border-t border-[#EAEAEA] mt-7 pt-5">
              <h4 className="text-[#3C8B85] font-bold text-right mb-5">مشخصات استاد دوره</h4>
              <div className="flex flex-col sm:flex-row-reverse items-start sm:items-center justify-between gap-3">
                <div className="flex flex-row-reverse">
                  <div className="w-14 h-14 rounded-full bg-cover bg-center bg-[#D9D9D9]" />
                  <div className="text-right flex-1 mr-3">
                    <div className="flex flex-row-reverse items-center gap-2">
                      <PenTool size={16} color="#808080" />
                      <span className="font-semibold text-[#4B4B4B]">استاد پورمرادی</span>
                    </div>
                    <p className="text-[#4B4B4B] text-sm mt-2">برنامه نویس خفن و دیزاینر حرفه ای</p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-2 text-[#4B4B4B] text-sm">
                  <Calendar size={14} />
                  <span>12 دوره</span>
                </div>
              </div>
            </div>
          </div>
          <div className="h-75 sm:h-109.75 rounded-3xl mt-5 relative bg-cover bg-center border-5 border-white  order-3 md:order-2"
           style={{
  backgroundImage: `url(${course?.imageAddress || "/programming.jpg"})`,
}}
          >
            <div
              title={
                course?.userFavorite
                  ? "حذف از رزروها"
                  : "افزودن به رزروها"
              }
              onClick={() => {
                if (isReserveLoading) return;
                handleAddReserve();
              }}
              className={` absolute top-7 right-7  bg-[#90909066]  rounded-full p-3 ${isReserveLoading
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
                }`}
            >
              <Bookmark
                color={course?.isCourseReseve ? "#2563EB" : "#FFFFFF"}
                fill={course?.isCourseReseve ? "#2563EB" : "transparent"}
              />
            </div>
            <div
              title={
                course?.userFavorite
                  ? "حذف از علاقه‌مندی‌ها"
                  : "افزودن به علاقه‌مندی‌ها"
              }
              onClick={() => {
                if (isFavoLoading) return;
                handleAddToFavo();
              }}
              className={`group absolute top-7 left-7 bg-[#90909066] rounded-full p-3 ${isFavoLoading
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
                }`}
            >
              <Heart
                color={course?.userFavorite ? "#EF4444" : "#FFFFFF"}
                fill={course?.userFavorite ? "#EF4444" : "transparent"}
              />


            </div>
          </div>
          <div className="flex flex-col justify-between md:flex-row-reverse gap-3 order-2 md:order-auto">
            <div className="flex flex-col gap-2 md:flex-row-reverse mt-3">
              <div className="text-[#3C8B85] text-right">میتونی به دوره امتیاز بدی</div>
              <div className="flex gap-1 flex-wrap justify-end">
                {hasRated && (
                  <span className="text-sm text-green-600 ml-2">
                    شما قبلاً امتیاز خود را ثبت کرده‌اید
                  </span>
                )}
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={22}
                    className={`transition-colors ${hasRated ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
                    fill={(hover || rating) >= star ? "#FFD700" : "transparent"}
                    color={(hover || rating) >= star ? "#FFD700" : "gray"}
                    onMouseEnter={() => { if (!hasRated) setHover(star); }}
                    onMouseLeave={() => { if (!hasRated) setHover(0); }}
                    onClick={() => {
                      if (hasRated) return;
                      if (!token) { setShowLoginModal(true); return; }
                      submitRating(star);
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 mt-3 ml-2 flex-wrap">
              <div
                onClick={() => {
                  if (isLikeLoading) return;
                  handleDislike();
                }}
                className={`flex items-center gap-1 transition ${isLikeLoading
                  ? "opacity-50 cursor-not-allowed pointer-events-none"
                  : "cursor-pointer hover:text-red-500"
                  }`}
              >
                <ThumbsDown
                  color={course?.userIsDissLike ? "#EF4444" : "#808080"}
                  fill={course?.userIsDissLike ? "#EF4444" : "transparent"}
                />

                <span className="text-sm">{course?.dissLikeCount || 0}</span>
              </div>
              <div
                onClick={() => {
                  if (isLikeLoading) return;
                  handleLike();
                }}
                className={`flex items-center gap-1 transition ${isLikeLoading
                  ? "opacity-50 cursor-not-allowed pointer-events-none"
                  : "cursor-pointer hover:text-green-500"
                  }`}
              >
                <ThumbsUp
                  color={course?.userIsLiked ? "#22C55E" : "#808080"}
                  fill={course?.userIsLiked ? "#22C55E" : "transparent"}
                />

                <span className="text-sm">{course?.likeCount || 0}</span>
              </div>
              <span className="text-[#4B4B4B]">از دوره راضی بودی؟</span>
            </div>
          </div>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040] mt-3  order-4 md:order-auto" dir="rtl">
            <div className="text-[#9B0EE1] dark:text-[#d07cff] font-bold text-[20px]">توضیحات دوره</div>
            <div
              className="text-[#4B4B4B] dark:text-gray-300 p-2 text-[16px] font-semibold"
              dangerouslySetInnerHTML={{
                __html: html,
              }}
            />
            <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040] mt-4">
              <div className="flex flex-col md:flex-row justify-between items-center mb-5 gap-3">
                <div className="flex items-center gap-2 flex-row-reverse">
                  <span className="text-[#4B4B4B] dark:text-gray-300 font-bold">({comments.length} مورد)</span>
                  <span className="text-[#9B0EE1] dark:text-[#d07cff] font-bold text-[28px]">نظرات</span>
                </div>
                <button
                  onClick={() => {
                    if (!token) { setShowLoginModal(true); return; }
                    setShowCommentModal(true);
                  }}
                  className="bg-[#2D9CDB] dark:bg-[#5BB8F0] text-white px-5 py-2 rounded-lg flex items-center gap-2"
                >
                  <span>+</span>
                  <span>نظر شما</span>
                </button>
              </div>

              {showCommentModal && (
                <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-3">
                  <div className="bg-white dark:bg-[#1a1a1a] w-full max-w-175 rounded-[30px] p-4 sm:p-6 relative">
                    <button
                      onClick={() => setShowCommentModal(false)}
                      className="absolute top-4 left-4 bg-[#FFE8EE] dark:bg-[#3a1620] text-[#FF4D6D] dark:text-[#ff7a93] px-3 py-1 rounded-xl text-sm"
                    >
                      بستن ✕
                    </button>
                    <div className="flex gap-4 mt-8">
                      <img
                        src={userdata?.currentPictureAddress || "/user.jfif"}
                        alt=""
                        className="w-14 h-14 rounded-full bg-amber-400"
                      />                      <div className="flex-1">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            handleComment({
                              title: formData.get("title"),
                              describe: formData.get("describe"),
                            });
                            setShowCommentModal(false);
                          }}
                        >
                          <input
                            name="title"
                            placeholder="عنوان نظر"
                            className="w-full border-b border-gray-300 dark:border-gray-700 bg-transparent text-[#2D2D2D] dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                          />
                          <textarea
                            name="describe"
                            placeholder="متن نظر"
                            className="w-full mt-3 bg-transparent text-[#2D2D2D] dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                          />
                          <button type="submit" className="text-[#9B0EE1] dark:text-[#d07cff] font-bold">ارسال</button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showLoginModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-3">
                  <div className="bg-white dark:bg-[#1a1a1a] w-full max-w-105 rounded-4xl p-6 sm:p-8 text-center shadow-xl relative">
                    <button
                      onClick={() => setShowLoginModal(false)}
                      className="absolute top-4 left-4 text-gray-400 dark:text-gray-500 hover:text-red-500 transition"
                    >
                      ✕
                    </button>
                    <div className="w-20 h-20 mx-auto rounded-full bg-[#F6EDFF] dark:bg-[#2a1230] flex items-center justify-center mb-5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-[#9B0EE1] dark:text-[#d07cff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a3 3 0 11-6 0 3 3 0 016 0zm-9 13a6 6 0 1112 0H6z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-[#2F2F2F] dark:text-gray-100 mb-3">ورود به حساب کاربری</h3>
                    <p className="text-[#707070] dark:text-gray-400 leading-7 mb-6">
                      برای ثبت نظر ابتدا باید وارد حساب کاربری خود شوید.
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowLoginModal(false)}
                        className="flex-1 border border-[#E5E5E5] dark:border-gray-700 rounded-2xl py-3 font-medium text-gray-600 dark:text-gray-300"
                      >
                        انصراف
                      </button>
                      <button
                        onClick={() => navigate("/login")}
                        className="flex-1 bg-[#9B0EE1] hover:bg-[#8610c2] text-white rounded-2xl py-3 font-bold transition"
                      >
                        ورود
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-4">
                {visiblePending.map((comment) => (
                  <CommentCardunaccept
                    key={comment.tempId}
                    comment={comment}
                  />
                ))}
                {visibleApproved.map((comment) => (
                  <NewsCommentCard
                    key={comment.id}
                    comment={comment}
                    replies={repliesMap[comment.id] || []}
                    fetchReplies={fetchReplies}
                    handleReply={handleReply}
                    insertDate={comment.insertDate}
                    setShowLoginModal={setShowLoginModal}
                    token={token}
                    fetchComments={fetchComments}
                    addReplyLoading={addReplyLoading}
                  />
                ))}

              </div>

              {/* دکمه نمایش بیشتر */}
              <div className="flex m-auto justify-center">
                {(comments.length > 2 || pendingComments.length > 2) && (
                  <button
                    className="bg-[#9B0EE1] text-white px-3 py-1 mt-3 rounded-4xl"
                    onClick={() => setShowAll(!showAll)}
                  >
                    {showAll ? "نمایش کمتر" : "نمایش بیشتر"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>


      {
        openModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 w-[90vw] max-w-md text-center">
              <div className="w-8 flex justify-center items-center mx-auto mb-3 aspect-square border border-green-600 rounded-full bg-green-100">
                <CheckCheck className="text-green-600" />
              </div>
              <h2 className="text-lg font-bold mb-4 text-green-600">عملیات موفق</h2>
              <p className="mb-6">
                بعد از تایید ادمین مربوط دوره شما به{" "}
                <Link to="/my-courses" className="text-blue-500 hover:underline mx-1">
                  دوره من
                </Link>{" "}
                اضافه خواهد شد.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setOpenModal(false)}
                  className="bg-[#4B4B4B33] px-4 py-2 rounded-xl"
                >
                  باشه
                </button>
                <Link
                  to=""
                  onClick={() => {
                    setOpenModal(false);
                    navigate("/dashboard/reserves");
                  }}
                  className="bg-[#3C8B85] text-white px-4 py-2 rounded-xl"
                >
                  رزروهای من
                </Link>
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
};

export default CourseDetail;