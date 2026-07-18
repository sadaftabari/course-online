import {
  ThumbsUp,
  ThumbsDown,
  CornerUpLeft,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { useEffect, useState } from "react";
import { GetRepliesComments } from "../../Services/GetRepliesCourseComments";

const CourseCommentCard = ({ comment }) => {
  console.log("comment", comment);
  const [replies, setReplies] = useState([]);
  const [showReplies, setShowReplies] = useState(false);

const userData = JSON.parse(localStorage.getItem("userData"));
  useEffect(() => {
    const fetchReplies = async () => {
      try {
        const data = await GetRepliesComments();

        const commentReplies = data.filter(
          (item) => item.parentId === comment.id
        );

        setReplies(commentReplies);
      } catch (error) {
        console.log(error);
      }
    };

    fetchReplies();
  }, [comment.id]);

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-3xl p-6">

      {/* HEADER */}
      <div className="flex justify-between">

        <div className="flex items-start gap-3">

          {/* USER IMAGE */}
          <img
            src={
              comment.pictureAddress ||
              "https://i.pravatar.cc/80"
            }
            alt={comment.author}
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="text-right">

            {/* AUTHOR */}
            <h4 className="font-bold text-[#3F3F46] text-lg">
              {comment.author}
            </h4>

            {/* TITLE */}
            {comment.title && (
              <h5 className="mt-1 text-[#4B4B4B] font-semibold">
                {comment.title}
              </h5>
            )}

            {/* DESCRIPTION */}
            <p className="mt-2 text-[#1F1F1F] font-bold text-[18px] leading-relaxed">
              {comment.describe}
            </p>

            {/* ACTIONS */}
            <div className="flex flex-row-reverse gap-5 mt-4">




              <button onClick={() => setShowReplytModal(true)} className="bg-[#EAF5FF] text-[#2D9CDB] px-4 py-1 rounded-full text-sm flex items-center gap-1">
                <CornerUpLeft size={14} />
                جواب دادن
              </button>

              <div className="flex items-center gap-1 text-[#22C55E]">
                <ThumbsUp size={18} />
                <span>{comment.likeCount}</span>
              </div>

              <div className="flex items-center gap-1 text-[#909090]">
                <ThumbsDown size={18} />
                <span>{comment.disslikeCount}</span>
              </div>

            </div>
          </div>
        </div>

        {/* DATE */}
        <span className="text-[#909090] text-sm whitespace-nowrap">
          {new Date(comment.insertDate).toLocaleDateString("fa-IR")}
        </span>

      </div>

      <div className="border-t border-[#EAEAEA] mt-5 pt-4 flex justify-start">

        <button
          onClick={() => replies.length && setShowReplies(!showReplies)}
          className="text-[#4B4B4B] text-sm flex items-center gap-2"
        >
          {replies.length > 0 ? (
            <>
              <span>مشاهده جواب ها ({replies.length})</span>

              {showReplies ? (
                <ChevronUp size={16} />
              ) : (
                <ChevronDown size={16} />
              )}
            </>
          ) : (
            <span className="text-[#909090]">جوابی ندارد</span>
          )}
        </button>

      </div>

      {showReplies && replies.length > 0 && (
        <div className="mt-4 mr-8 border-r-2 border-[#EAEAEA] pr-4 space-y-4">

          {replies.map((reply) => (
            <div
              key={reply.id}
              className="bg-[#F8F8F8] rounded-2xl p-4 shadow-sm"
            >

              <div className="flex justify-between items-start">

                <div className="flex items-center gap-3">

                  <img
                    src={reply.pictureAddress || userData?.currentPictureAddress || "https://i.pravatar.cc/40"}
                    alt=""
                    className="w-10 h-10 rounded-full"
                  />

                  <div>

                    <h5 className="font-bold text-[#3F3F46]">
                      {reply.author || "کاربر"}
                    </h5>

                    <span className="text-xs text-[#909090]">
                      {new Date(reply.insertDate).toLocaleDateString("fa-IR")}
                    </span>

                  </div>

                </div>

              </div>

              {reply.title && (
                <h4 className="font-bold text-[#2F2F2F] mt-3">
                  {reply.title}
                </h4>
              )}

              <p className="text-[#4B4B4B] mt-2 leading-7">
                {reply.describe}
              </p>

              <div className="flex items-center gap-5 mt-4 text-sm">

                <div className="flex items-center gap-1 text-[#22C55E]">
                  <ThumbsUp size={16} />
                  <span>{reply.likeCount}</span>
                </div>

                <div className="flex items-center gap-1 text-[#909090]">
                  <ThumbsDown size={16} />
                  <span>{reply.disslikeCount}</span>
                </div>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default CourseCommentCard;