import React, { useState, useEffect } from "react";
import { GetMyCoursesComments } from "../../../Services/GetMyCoursesComments";
import moment from "moment-jalaali";
import { GetMyNewsComments } from "../../../Services/GetMyNewsComments";

export default function CommentsSection() {
  const [comments, setComments] = useState([]);
  const [newscomments, setNewsComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [showCourseCount, setShowCourseCount] = useState(2);
const [showNewsCount, setShowNewsCount] = useState(2);
  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await GetMyCoursesComments();
      const newsdata = await GetMyNewsComments();
      console.log("newsdata",newsdata);
      
      const formattedData = data.myCommentsDtos?.map(item => ({
        id: item.id,
        commentId: item.commentId,
        courseId: item.courseId,
        courseTitle: item.courseTitle,
        title: item.title,
        describe: item.describe,
        comment: item.describe || item.title,
        userName: item.author || "کاربر",
        userAvatar: item.pictureAddress || null,
        date: item.insertDate,
        likeCount: item.likeCount || 0,
        disslikeCount: item.disslikeCount || 0,
        currentUserIsLike: item.currentUserIsLike || false,
        currentUserIsDissLike: item.currentUserIsDissLike || false,
        currentUserEmotion: item.currentUserEmotion || "",
        accept: item.accept || false,
        parentId: item.parentId || "",
        userId: item.userId,
        course: item.course
      })) || [];
      
      setComments(formattedData);
      setNewsComments(newsdata.myNewsCommetDtos);


      
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error loading comments:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    const date = new Date(dateString);
    return moment(date).format('jDD jMMMM jYYYY');
  };

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-6 dark:bg-[#111]">
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3E8D88]"></div>
          <span className="mr-2 text-gray-500">در حال بارگذاری نظرات...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-3xl p-6">
        <div className="text-center py-8">
          <p className="text-red-500 mb-3">خطا: {error}</p>
          <button
            onClick={fetchComments}
            className="px-4 py-2 bg-[#3E8D88] text-white rounded-lg text-sm"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }
console.log("comments",comments);

return (
  <div className="bg-white dark:bg-[#111] rounded-3xl p-6 transition-colors duration-300">
    
    <div className="flex justify-between items-center mb-6">
      <span className="text-[#B620FF] dark:text-[#C084FC] font-bold text-lg">
        نظرات کاربران
      </span>

      <button className="text-[#2D9CDB] dark:text-[#60A5FA] text-sm font-medium">
        مشاهده بیشتر {" > "}
      </button>
    </div>
<div className="bg-[#F8F9FA] dark:bg-[#1A1A1A] rounded-2xl p-5 mb-6">
  <div className="flex justify-between items-center mb-4">
    <h3 className="font-bold text-[#B620FF] text-lg">
      نظرات خبرها
    </h3>

    {newscomments.length > 2 && (
      <button
        onClick={() =>
          setShowNewsCount(
            showNewsCount === 2 ? newscomments.length : 2
          )
        }
        className="text-[#2D9CDB] text-sm hover:underline"
      >
        {showNewsCount === 2 ? "مشاهده بیشتر" : "بستن"}
      </button>
    )}
  </div>

  {newscomments.length === 0 ? (
    <div className="text-center py-8 text-gray-500">
      هیچ نظری برای اخبار یافت نشد
    </div>
  ) : (
    <div className="space-y-3">
      {newscomments.slice(0, showNewsCount).map((comment) => (
        <div
          key={comment.id}
          className="bg-white dark:bg-[#111] rounded-xl p-4 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-purple-700">شما</span>

            <span className="text-xs text-gray-400">
              {formatDate(comment.insertDate)}
            </span>
          </div>

          <p className="text-gray-700 dark:text-gray-300">
            {comment.title}
          </p>
        </div>
      ))}
    </div>
  )}
</div>
<div className="bg-[#F8F9FA] dark:bg-[#1A1A1A] rounded-2xl p-5">
  <div className="flex justify-between items-center mb-4">
    <h3 className="font-bold text-[#3E8D88] text-lg">
      نظرات دوره‌ها
    </h3>

    {comments.length > 2 && (
      <button
        onClick={() =>
          setShowCourseCount(
            showCourseCount === 2 ? comments.length : 2
          )
        }
        className="text-[#2D9CDB] text-sm hover:underline"
      >
        {showCourseCount === 2 ? "مشاهده بیشتر" : "بستن"}
      </button>
    )}
  </div>

  {comments.length === 0 ? (
    <div className="text-center py-8 text-gray-500">
      هیچ نظری برای دوره‌ها یافت نشد
    </div>
  ) : (
    <div className="space-y-3">
      {comments.slice(0, showCourseCount).map((comment) => (
        <div
          key={comment.id}
          className="bg-white dark:bg-[#111] rounded-xl p-4 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex justify-between items-center mb-2">
            <div>
              <span className="font-bold text-[#3E8D88]">
                شما
              </span>
      {!comment.accept && (
  <span className="inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-700">
    در انتظار تایید
  </span>
)}
              {comment.courseTitle && (
                <p className="text-xs text-gray-500 mt-1">
                  {comment.courseTitle}
                </p>
              )}
            </div>

            <span className="text-xs text-gray-400">
              {formatDate(comment.date)}
            </span>
          </div>

          <p className="text-gray-700 dark:text-gray-300 mb-3">
            {comment.comment}
          </p>

          <div className="flex gap-4 text-sm">
            <span className="text-green-600">
                👍 {comment.likeCount}
            </span>

            <span className="text-red-500">
                👎 {comment.disslikeCount}
            </span>
          </div>
        </div>
      ))}
    </div>
  )}
</div>
  </div>
);
}