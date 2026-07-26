import {
  Bookmark,
  Calendar,
  Eye,
  Heart,
  Link2,
  ListFilter,
  PenTool,
  Star,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import RelatedNews from "./RelatedNews";
import { useEffect, useState } from "react";
import { GetNewsById } from "../../Services/GetNewsById";
import { GetTopNewsList } from "../../Services/GetTopNewsList";
import NewsDetailsSkeleton from "../Skeletons/NewsDetailsSkeleton";
import { toast } from "react-toastify";
import NewsCommentCard from "./NewsCommentCard";
import { GetNewsComments } from "../../Services/GetNewsComments";
import { PostNewsRate } from "../../Services/PostNewsRate";
import { PostNewsLike } from "../../Services/PostNewsLike";
import { PostNewsDisLike } from "../../Services/PostNewsDisLike";
import { GetRepliesNewsComments } from "../../Services/GetRepliesNewsComments";
import { postNewsFavo } from "../../Services/postNewsFavo";
import { deleteNewsFavo } from "../../Services/deleteNewsFavo";
import CommentCardunaccept from "../global/CommentCardunaccept";
import { createNewsComment } from "../../Services/createNewsComment";

const NewsDetail = () => {
  const { id } = useParams();

  const [repliesMap, setRepliesMap] = useState({});

  const handleCopy = async () => {
    await navigator.clipboard.writeText(window.location.href);
    toast.success("لینک صفحه کپی شد");
  };
  const navigate = useNavigate();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedNews, setRelatedNews] = useState([]);

  const [comments, setComments] = useState([]);
  const [pendingComments, setPendingComments] = useState([]);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [commentTitle, setCommentTitle] = useState("");
  const [commentText, setCommentText] = useState("");
  const [rating, setRating] = useState(news?.newsRate?.avg || 0);
  const [hover, setHover] = useState(0);
  const [showAll, setShowAll] = useState(false);

  // ** مثل صفحه‌ی دوره: نمایش هم‌زمان کامنت‌های تایید نشده و تایید شده
  const visiblePending = showAll ? pendingComments : pendingComments.slice(0, 2);
  const visibleApproved = showAll ? comments : comments.slice(0, 2);

  const [isFavoLoading, setIsFavoLoading] = useState(false);

  const [visibleCount, setVisibleCount] = useState(3);
  const token = localStorage.getItem("jwt");

  const submitRating = async (rate) => {
    try {
      await PostNewsRate(id, rate);
      setRating(rate);
      const data = await GetNewsById(id);
      setNews(data.detailsNewsDto);
      toast.success("امتیاز شما ثبت شد");
    } catch (error) {
      console.log(error.response?.data);
      console.log(error.response?.status);
      toast.error("خطا در ثبت امتیاز");
    }
  };
  const hasRated = news?.currentUserSetRate || news?.currentUserRateNumber > 0;

  const handleComment = async ({ title, describe }) => {
    const tempComment = {
      tempId: Date.now(),
      title,
      describe,
      isTemp: true,
      insertDate: new Date().toISOString(),
      newsId: id,
    };

    try {
      await createNewsComment({
        title,
        describe,
        newsId: id,
      });

      const currentNewsComments = pendingComments.filter(
        (comment) => String(comment.newsId) === String(id)
      );

      const updated = [tempComment, ...currentNewsComments];

      setPendingComments(updated);
      localStorage.setItem(
        "pendingNewsComments",
        JSON.stringify(updated)
      );

      toast.success("کامنت ثبت شد");
    } catch (err) {
      console.log(err);
      toast.error("خطا در ثبت کامنت");
    }
  };

  const fetchComments = async () => {
    try {
      const commentsData = await GetNewsComments(id);

      const savedPending =
        JSON.parse(localStorage.getItem("pendingNewsComments")) || [];

      const currentNewsPending = savedPending.filter(
        (comment) => String(comment.newsId) === String(id)
      );

      // هر کامنت pending ای که تو approved پیدا بشه یعنی تایید شده، پس حذفش می‌کنیم
      const stillPending = currentNewsPending.filter((pc) => {
        const isApproved = commentsData.some(
          (c) => c.title === pc.title && c.describe === pc.describe
        );
        return !isApproved;
      });

      const otherNewsPending = savedPending.filter(
        (comment) => String(comment.newsId) !== String(id)
      );

      const updatedLocalStorage = [...otherNewsPending, ...stillPending];
      localStorage.setItem("pendingNewsComments", JSON.stringify(updatedLocalStorage));

      setComments(commentsData);
      setPendingComments(stillPending);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchReplies = async (commentId) => {
    try {
      const data = await GetRepliesNewsComments(commentId);

      setRepliesMap((prev) => ({
        ...prev,
        [commentId]: data,
      }));
    } catch (error) {
      console.log(error);
    }
  };

  const handleLike = async () => {
    if (!token) {
      setShowLoginModal(true);
      return;
    }

    try {
      await PostNewsLike(news.id);

      const data = await GetNewsById(id);
      setNews(data.detailsNewsDto);

      toast.success("لایک ثبت شد");
    } catch (error) {
      console.log(error);
    }
  };

  const handleDislike = async () => {
    if (!token) {
      setShowLoginModal(true);
      return;
    }

    try {
      await PostNewsDisLike(news.id);

      const data = await GetNewsById(id);
      setNews(data.detailsNewsDto);

      toast.success("دیسلایک ثبت شد");
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddToFavo = async () => {
    console.log("news",news);
    
    try {
      setIsFavoLoading(true);
      if (news.currentUserFavoriteId) {
        await deleteNewsFavo(news.currentUserFavoriteId);
      } else {
        await postNewsFavo(id);
      }

      const data = await GetNewsById(id);
      console.log(222222222,data);
      
      setNews(data.detailsNewsDto);
    } catch (error) {
      console.log(error);
      toast.error("علاقه مندی با خطا مواجه شد");
    } finally {
      setIsFavoLoading(false);
    }
  };

  useEffect(() => {
    if (news?.newsRate?.avg) {
      setRating(news.newsRate.avg);
    }
  }, [news]);

  useEffect(() => {
    fetchComments();
  }, [id]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);

        const data = await GetNewsById(id);
        setNews(data.detailsNewsDto);
        setRating(data.currentUserRateNumber ?? 0);

        const allNews = await GetTopNewsList();

        const filtered = allNews.filter(
          (item) => String(item.id) !== String(data.detailsNewsDto.id)
        );

        setRelatedNews(filtered);

        setVisibleCount(3);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id]);

  if (loading) {
    return <NewsDetailsSkeleton />;
  }

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mt-5 lg:mt-10">
        <div className="w-full lg:w-[30%] flex gap-5 flex-col order-1 lg:order-1">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040]">
            <h3 className="text-[#9B0EE1] font-bold text-[18px] text-right">
              مشخصات خبر
            </h3>

            <div className="border-t border-[#EAEAEA] dark:border-gray-700 mt-5 pt-5">
              <div className="flex flex-col gap-6">
                <div className="flex flex-row-reverse justify-between items-center">
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <Eye size={20} color="#808080" />
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">
                      بازدیدکنندگان
                    </span>
                  </div>

                  <span className="bg-[#DDF3EF] dark:bg-[#0f2a26] text-[#3C8B85] dark:text-[#4FD1C5] px-4 py-1 rounded-full text-sm">
                    {(news.currentView || 0).toLocaleString("fa-IR")} نفر
                  </span>
                </div>

                <div className="flex flex-row-reverse justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">
                      دسته بندی
                    </span>
                    <ListFilter size={20} color="#808080" />
                  </div>

                  <span className="bg-[#F6D9FF] dark:bg-[#2a1230] text-[#9B0EE1] dark:text-[#d07cff] px-4 py-1 rounded-full text-sm">
                    {news.newsCatregoryName}
                  </span>
                </div>

                <div className="flex flex-row-reverse justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4B4B4B] dark:text-gray-300 font-semibold">
                      تاریخ انتشار خبر
                    </span>
                    <Calendar size={20} color="#808080" />
                  </div>

                  <span className="text-[#3C8B85] dark:text-[#4FD1C5]">
                    {new Date(news.insertDate).toLocaleDateString("fa-IR")}
                  </span>
                </div>

                <button
                  onClick={handleCopy}
                  className="w-full h-14 border-2 border-[#9B0EE1] dark:border-[#d07cff] rounded-2xl text-[#9B0EE1] dark:text-[#d07cff] font-bold text-xl flex items-center justify-center gap-3"
                >
                  <Link2 size={20} />
                  کپی کردن لینک صفحه
                </button>
              </div>
            </div>

            <div className="border-t border-[#EAEAEA] dark:border-gray-700 mt-7 pt-5">
              <h4 className="text-[#3C8B85] dark:text-[#4FD1C5] font-bold text-right mb-5">
                مشخصات نویسنده
              </h4>

              <div className="flex flex-row-reverse items-center justify-between">
                <div className="flex flex-row-reverse">
                  <div
                    className="w-14 h-14 rounded-full bg-cover bg-center bg-[#D9D9D9] dark:bg-gray-700"
                    style={{
                      backgroundImage: news.addUserProfileImage
                        ? `url(/${news.addUserProfileImage})`
                        : "none",
                    }}
                  />

                  <div className="text-right flex-1 mr-3">
                    <div className="flex flex-row-reverse items-center gap-2">
                      <PenTool size={16} color="#808080" />

                      <span className="font-semibold text-[#4B4B4B] dark:text-gray-300">
                        {news.addUserFullName &&
                          news.addUserFullName !== "null null"
                          ? news.addUserFullName
                          : "نویسنده نامشخص"}
                      </span>
                    </div>

                    <p className="text-[#4B4B4B] dark:text-gray-400 text-sm mt-2">
                      نویسنده مقاله
                    </p>
                  </div>
                </div>

                <div className="flex flex-row-reverse items-center gap-2 mt-4 text-[#4B4B4B] dark:text-gray-400 text-sm">
                  <Calendar size={14} />
                  <span>منتشر شده</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1a1a1a] rounded-[28px] p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040]">
            <div className="flex flex-row-reverse justify-between items-center">
              <h2 className="text-[#3C8B85] dark:text-[#4FD1C5] text-[28px] font-bold">
                اخبار مرتبط
              </h2>

              <button
                className="text-[#2D9CDB] dark:text-[#60a5fa] text-lg"
                onClick={() => {
                  setVisibleCount((prev) => prev + 3);
                }}
              >
                خبر های بیشتر
              </button>
            </div>

            <div className="border-t border-[#E5E5E5] dark:border-gray-700 mt-5 pt-6 max-h-175 overflow-y-auto">
              <div className="flex flex-col gap-6">
                {relatedNews?.slice(0, visibleCount).map((item) => (
                  <RelatedNews key={item.id} New={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[70%] flex flex-col order-1 lg:order-2">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div className="text-[28px] font-bold text-black dark:text-white">{news.title}</div>

            <div className="flex gap-1 items-center text-black dark:text-white">
              <Star fill="#FFD700" color="#FFD700" size={18} />
              <span>{(news.newsRate?.avg || 0).toFixed(1)}</span>
            </div>
          </div>

          <div
            className="h-109.75 rounded-3xl mt-5 relative bg-cover bg-center border-5 border-white dark:border-gray-800"
            style={{
              backgroundImage: `url(${news.currentImageAddress})`,
            }}
          >
            <div
              title={
                news?.isCurrentUserFavorite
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
                color={news?.currentUserFavoriteId ? "#EF4444" : "#FFFFFF"}
                fill={news?.currentUserFavoriteId ? "#EF4444" : "transparent"}
              />
            </div>
          </div>

          <div className="flex flex-col  justify-between md:flex-row-reverse text-black dark:text-white">
            <div className="flex flex-col gap-2 md:flex-row-reverse mt-3">
              <div className="text-[#3C8B85] text-right dark:text-[#4FD1C5]">میتونی به خبر امتیاز بدی</div>

              <div className="flex gap-1">
                {hasRated && (
                  <span className="text-sm text-green-600 dark:text-green-400 ml-2">
                    شما قبلاً امتیاز خود را ثبت کرده‌اید
                  </span>
                )}

                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={22}
                    className={`transition-colors ${hasRated ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                      }`}
                    fill={(hover || rating) >= star ? "#FFD700" : "transparent"}
                    color={(hover || rating) >= star ? "#FFD700" : "gray"}
                    onMouseEnter={() => {
                      if (!hasRated) setHover(star);
                    }}
                    onMouseLeave={() => {
                      if (!hasRated) setHover(0);
                    }}
                    onClick={() => {
                      if (hasRated) return;

                      if (!token) {
                        setShowLoginModal(true);
                        return;
                      }

                      submitRating(star);
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 mt-3 ml-2 text-black dark:text-white">
              <div
                onClick={handleDislike}
                className="flex items-center gap-1 cursor-pointer transition hover:text-red-500"
              >
                <ThumbsDown
                  color={news.currentUserIsDissLike ? "#EF4444" : "#808080"}
                  fill={news.currentUserIsDissLike ? "#EF4444" : "transparent"}
                />

                <span className="text-sm">{news.currentDissLikeCount || 0}</span>
              </div>

              <div
                onClick={handleLike}
                className="flex items-center gap-1 cursor-pointer transition hover:text-green-500"
              >
                <ThumbsUp
                  color={news.currentUserIsLike ? "#22C55E" : "#808080"}
                  fill={news.currentUserIsLike ? "#22C55E" : "transparent"}
                />

                <span className="text-sm">{news.currentLikeCount || 0}</span>
              </div>

              <span className="text-[#4B4B4B] dark:text-gray-300">از خبر راضی بودی؟</span>
            </div>
          </div>

          <div
            className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040] mt-3"
            dir="rtl"
          >
            <div className="text-[#9B0EE1] font-bold text-[20px]">توضیحات خبر</div>

         <div
  className="text-[#4B4B4B] dark:text-gray-300 p-2 text-[16px] font-semibold"
  dangerouslySetInnerHTML={{
    __html: news?.describe || "توضیحی ثبت نشده است",
  }}
/>

            <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] dark:shadow-[0px_0px_40px_0px_#00000040] mt-4">
              <div className="flex flex-col md:flex-row justify-between items-center mb-5">
                <div className="flex items-center gap-2 flex-row-reverse">
                  <span className="text-[#4B4B4B] dark:text-gray-300 font-bold">
                    ({comments.length} مورد)
                  </span>

                  <span className="text-[#9B0EE1] font-bold text-[28px]">نظرات</span>
                </div>

                <button
                  onClick={() => {
                    if (!token) {
                      setShowLoginModal(true);
                      return;
                    }

                    setShowCommentModal(true);
                  }}
                  className="bg-[#2D9CDB] dark:bg-[#2563eb] text-white px-5 py-2 rounded-lg flex items-center gap-2"
                >
                  <span>+</span>
                  <span>نظر شما</span>
                </button>
              </div>

              {showCommentModal && (
                <div className="fixed inset-0 bg-black/40 dark:bg-black/70 z-50 flex items-center justify-center">
                  <div className="bg-white dark:bg-[#1a1a1a] w-175 rounded-[30px] p-6 relative">
                    <button
                      onClick={() => setShowCommentModal(false)}
                      className="absolute top-4 left-4 bg-[#FFE8EE] dark:bg-red-900 text-[#FF4D6D] px-3 py-1 rounded-xl text-sm"
                    >
                      بستن ✕
                    </button>

                    <div className="flex gap-4 mt-8">
                      <img
                        src="/avatar.png"
                        alt=""
                        className="w-14 h-14 rounded-full"
                      />

                      <div className="flex-1">
                        <input
                          type="text"
                          value={commentTitle}
                          onChange={(e) => setCommentTitle(e.target.value)}
                          placeholder="عنوان نظر خود را وارد کنید"
                          className="w-full border-b border-gray-300 dark:border-gray-700 outline-none text-right pb-2 bg-transparent text-black dark:text-white"
                        />

                        <textarea
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          placeholder="پیام خود را وارد کنید..."
                          className="w-full mt-4 h-24 resize-none outline-none text-right bg-transparent text-black dark:text-white"
                        />

                        <div className="flex justify-between items-center mt-4">
                          <span className="text-gray-400 text-xl">☺</span>

                          <button
                            onClick={() => {
                              handleComment({
                                title: commentTitle,
                                describe: commentText,
                              });
                              setShowCommentModal(false);
                              setCommentTitle("");
                              setCommentText("");
                            }}
                            className="bg-[#2D9CDB] dark:bg-[#2563eb] text-white px-6 py-2 rounded-xl flex items-center gap-2"
                          >
                            ارسال
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showLoginModal && (
                <div className="fixed inset-0 bg-black/40 dark:bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center">
                  <div className="bg-white dark:bg-[#1a1a1a] w-105 rounded-4xl p-8 text-center shadow-xl relative">
                    <button
                      onClick={() => setShowLoginModal(false)}
                      className="absolute top-4 left-4 text-gray-400 hover:text-red-500 transition"
                    >
                      ✕
                    </button>

                    <div className="w-20 h-20 mx-auto rounded-full bg-[#F6EDFF] dark:bg-[#2a1b33] flex items-center justify-center mb-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-10 h-10 text-[#9B0EE1]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 7a3 3 0 11-6 0 3 3 0 016 0zm-9 13a6 6 0 1112 0H6z"
                        />
                      </svg>
                    </div>

                    <h3 className="text-2xl font-bold text-[#2F2F2F] dark:text-white mb-3">
                      ورود به حساب کاربری
                    </h3>

                    <p className="text-[#707070] dark:text-gray-300 leading-7 mb-6">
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
                    pictureAddress={comment.pictureAddress}
                    insertDate={comment.inserDate}
                  />
                ))}
              </div>

              <div className="flex m-auto justify-center">
                {(comments.length > 2 || pendingComments.length > 2) && (
                  <button
                    className="bg-[#9B0EE1] dark:bg-[#7c3aed] text-white px-3 py-1 mt-3 rounded-4xl"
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
    </div>
  );
};

export default NewsDetail;