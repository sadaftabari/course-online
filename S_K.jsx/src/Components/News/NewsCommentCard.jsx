import {
  ThumbsUp,
  ThumbsDown,
  CornerUpLeft,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PostCourseCommentLike } from "../../Services/PostCourseCommentLike";
import { deleteCourseCommentLike } from "../../Services/deleteCourseCommentLike";
import { PostCourseCommentDissLike } from "../../Services/PostCourseCommentDissLike";
import { deleteCourseCommentDissLike } from "../../Services/deleteCourseCommentDissLike";

const NewsCommentCard = ({ comment, replies = [], fetchReplies, pictureAddress, insertDate, handleReply, setShowLoginModal, token, fetchComments ,addReplyLoading}) => {
  console.log("comment", comment);

  const [showReplies, setShowReplies] = useState(false);
  const [isCommentLikeLoading, setIsCommentLikeLoading] = useState(false);
  const [showReplytModal, setShowReplytModal] = useState(false);
  const [isReplyLoading, setIsReplyLoading] = useState(false);
  const userData = JSON.parse(localStorage.getItem("userdata"));
  console.log("replies", replies);

  useEffect(() => {
    const loadReplies = async () => {
      try {
        setIsReplyLoading(true);
        await fetchReplies(comment.id);
      } catch (error) {
        console.log(error);
      } finally {
        setIsReplyLoading(false);
      }
    };

    loadReplies();
  }, [comment.id]);


  const handleOpenReplyModal = async () => {
    if (!token) {
      setShowLoginModal(true);
      return;
    }
    setShowReplytModal(true)
  }
  const handleLike = async () => {
    if (!token) {
      setShowLoginModal(true);
      return;
    }
    setIsCommentLikeLoading(true)
    try {

      if (comment.currentUserIsLike) {
        await deleteCourseCommentLike(comment.id);
      } else {
        await PostCourseCommentLike(comment.id);
      }
      fetchComments();
    } catch (error) {
      console.log(error);
    }
    finally {
      setIsCommentLikeLoading(false)
    }
  };

  const handleDislike = async () => {

    if (!token) {
      setShowLoginModal(true);
      return;

    }
    setIsCommentLikeLoading(true)
    try {

      if (comment.currentUserIsDissLike) {
        await deleteCourseCommentDissLike(comment.id);
      } else {
        await PostCourseCommentDissLike(comment.id);
      }



      fetchComments();
    } catch (error) {
      console.log(error);
    }
    finally {
      setIsCommentLikeLoading(false)
    }
  };


  return (
    <div className="bg-white flex flex-col dark:bg-[#1a1a1a] border border-[#E5E5E5] dark:border-gray-700 rounded-3xl p-6">

      <div className="flex flex-col md:flex-row justify-between">

        <div className="flex flex-col md:flex-row items-start gap-3 ">

          <img
            src={

              comment?.pictureAddress ||
              "/user.jfif"
            }
            alt={comment.author}
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="text-right w-full min-w-0 flex-1">
            <h4 className="font-bold text-[#3F3F46] text-lg flex-wrap">
              {comment.author}
            </h4>

            {comment.title && (
              <h5 className="mt-1 text-[#4B4B4B] dark:text-gray-300 font-semibold break-words whitespace-pre-wrap">                {comment.title}
              </h5>
            )}

            <p className="mt-2 text-[#1F1F1F] dark:text-gray-200 font-bold text-[18px] leading-relaxed break-words whitespace-pre-wrap">
              {comment.describe}
            </p>

            <div disabled={isCommentLikeLoading} className="flex flex-row-reverse gap-5 mt-4 justify-end">

              <button onClick={() => handleOpenReplyModal()} className="bg-[#EAF5FF] dark:bg-[#0f2233] text-[#2D9CDB] dark:text-[#60a5fa] px-4 py-1 rounded-full text-sm flex items-center gap-1">
                <CornerUpLeft size={14} />
                جواب دادن
              </button>

              <div onClick={handleDislike} className={`flex items-center gap-1 transition ${isCommentLikeLoading
                ? "opacity-50 cursor-not-allowed pointer-events-none"
                : "cursor-pointer hover:text-red-500"
                }`}>
                <ThumbsDown disabled={isCommentLikeLoading}
                  color={comment?.currentUserIsDissLike ? "#EF4444" : "#808080"}
                  fill={comment?.currentUserIsDissLike ? "#EF4444" : "transparent"} size={18} />
                <span>{comment.disslikeCount}</span>
              </div>

              <div onClick={handleLike} className={`flex items-center gap-1 transition ${isCommentLikeLoading
                ? "opacity-50 cursor-not-allowed pointer-events-none"
                : "cursor-pointer hover:text-green-500"
                }`}>
                <ThumbsUp disabled={isCommentLikeLoading}
                  color={comment?.currentUserIsLike ? "#22C55E" : "#808080"}
                  fill={comment?.currentUserIsLike ? "#22C55E" : "transparent"} size={18} />
                <span>{comment.likeCount}</span>
              </div>

            </div>

          </div>

        </div>

        <span className="text-[#909090] dark:text-gray-400 text-sm whitespace-nowrap">
          {new Date(insertDate).toLocaleDateString("fa-IR")}
        </span>

      </div>

      <div className="border-t border-[#EAEAEA] dark:border-gray-700 mt-5 pt-4 flex justify-start">

        <button
          onClick={() => {
            if (!isReplyLoading) {
              setShowReplies((prev) => (!prev))
            }
          }}
          className="text-[#4B4B4B] dark:text-gray-300 text-sm flex items-center gap-2"
        >
          {isReplyLoading ? (
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#9B0EE1] border-t-transparent"></div>
              <span>در حال بارگذاری پاسخ‌ها</span>
            </span>
          ) : addReplyLoading ? (
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#9B0EE1] border-t-transparent"></div>
              <span>در حال ارسال پاسخ</span>
            </span>
          ) : replies.length > 0 ? (
            <>
              <span>مشاهده جواب ها ({replies.length})</span>

              {showReplies ? (
                <ChevronUp size={16} />
              ) : (
                <ChevronDown size={16} />
              )}
            </>
          ) : (
            <span className="text-[#909090] dark:text-gray-500">جوابی ندارد</span>
          )}
        </button>

      </div>

      {showReplies && replies.length > 0 && (
        <div className="mt-4 mr-8 border-r-2 border-[#EAEAEA] dark:border-gray-700 pr-4 space-y-4 flex  flex-col gap-4">

          {replies.map((reply) => (
            <div
              key={reply.id}
              className="bg-[#F8F8F8] dark:bg-[#111111] rounded-2xl p-4 shadow-sm"
            >

              <div className="flex justify-between items-start">

                <div className="flex items-center gap-3">

                  <img
                    src={reply.pictureAddress || "/user.jfif"}
                    alt=""
                    className="w-10 h-10 rounded-full"
                  />

                  <div>

                    <h5 className="font-bold text-[#3F3F46] dark:text-gray-200">
                      {reply.author || "کاربر"}
                    </h5>

                    <span className="text-xs text-[#909090] dark:text-gray-400">
                      {new Date(reply.insertDate).toLocaleDateString("fa-IR")}
                    </span>

                  </div>

                </div>

              </div>

              {reply.title && (
                <h4 className="font-bold text-[#2F2F2F] dark:text-gray-200 mt-3">
                  {reply.title}
                </h4>
              )}

              <p className="text-[#4B4B4B] dark:text-gray-300 mt-2 leading-7">
                {reply.describe}
              </p>

              <div className="flex items-center gap-5 mt-4 text-sm">

                <div className="flex items-center gap-1 text-[#22C55E]">
                  <ThumbsUp size={16} />
                  <span>{reply.likeCount}</span>
                </div>

                <div className="flex items-center gap-1 text-[#909090] dark:text-gray-400">
                  <ThumbsDown size={16} />
                  <span>{reply.disslikeCount}</span>
                </div>

              </div>

            </div>
          ))}

        </div>
      )}

      {showReplytModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
          <div className="bg-white w-175 rounded-[30px] p-6 relative">
            <button
              onClick={() => setShowReplytModal(false)}
              className="absolute top-4 left-4 bg-[#FFE8EE] text-[#FF4D6D] px-3 py-1 rounded-xl text-sm"
            >
              بستن ✕
            </button>
            <div className="flex gap-4 mt-8">

              <img src={userData?.currentPictureAddress || "/user.jfif"} alt="" className="w-14 h-14 rounded-full bg-amber-400" />
              <div className="flex-1">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target);
                    handleReply({
                      title: formData.get("title"),
                      describe: formData.get("describe"),
                      commentId: comment.id
                    });
                    setShowReplytModal(false);
                  }}
                >
                  <input
                    name="title"
                    placeholder="عنوان نظر"
                    className="w-full border-b border-gray-300"
                  />
                  <textarea
                    name="describe"
                    placeholder="متن نظر"
                    className="w-full mt-3"
                  />
                  <button type="submit" disabled={addReplyLoading}>
                    {addReplyLoading ? "در حال ارسال" : "ارسال"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default NewsCommentCard;