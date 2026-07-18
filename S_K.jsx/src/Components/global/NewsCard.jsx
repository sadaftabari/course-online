import React, { useState } from "react";
import { Eye, Heart, Star, PenTool } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { DeleteFavoriteNews } from "../../Services/PostDeleteFavoriteNews";
import { AddFavoriteNews } from "../../Services/PostAddFavoriteNews";

const NewsCard = ({ New }) => {
  console.log(New);
  
  const navigate = useNavigate();

  const [isFavorite, setIsFavorite] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
 
  const imageUrl = New.currentImageAddress
    ? `${New.currentImageAddress}`
    : "/news-placeholder.jpg";

  const author =
    New.addUserFullName && New.addUserFullName !== "null null"
      ? New.addUserFullName
      : "نویسنده نامشخص";

  return (
    <div
      className="relative w-full  h-105 rounded-[40px] overflow-hidden shadow-lg  border-5 border-white"
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-linear-to-t from-[#3B4453] via-[#3B445390] to-transparent" />

      <button
        
        className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110"
      >
        <Heart
          size={20}
          color="white"
          fill={New?.isCurrentUserFavorite ? "red" : "none"}
        />
      </button>

      <div className="absolute bottom-0 left-0 right-0 z-20 p-6 text-white">
        <div className="flex flex-col gap-4 text-right">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1">
              <Star size={18} fill="#FFD700" color="#FFD700" />
              <span>{New.newsRate?.avg || 0}</span>
            </div>

            <h2 className="font-bold text-[24px] leading-8">{New.title}</h2>
          </div>

          <p className="text-[16px] text-gray-200 line-clamp-2 leading-7">
            {New.miniDescribe}
          </p>

          <div className="flex justify-end items-center gap-2 text-gray-200">
            <span>{author}</span>
            <PenTool size={16} />
          </div>

          <div className="border-t border-white/20 pt-4 flex items-center justify-between">
            <Link
              to={`/NewsDetail/${New.id}`}
              className="px-6 py-2 border-2 border-white rounded-full text-sm hover:bg-white hover:text-black transition-all"
            >
              بیشتر بخوانید
            </Link>

            <div className="flex items-center gap-2">
              <span>{(New.currentView || 0).toLocaleString("fa-IR")}</span>
              <Eye size={18} />
            </div>
          </div>
        </div>
      </div>
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="relative w-105 rounded-4xl bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute left-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500"
            >
              ✕
            </button>

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#F6EDFF]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9B0EE1] text-white text-xl">
              </div>
            </div>

            <h3 className="text-center text-2xl font-extrabold text-[#2F2F2F]">
              ورود به حساب کاربری
            </h3>

            <p className="mt-3 text-center leading-7 text-[#707070]">
              برای استفاده از این قابلیت ابتدا باید وارد حساب کاربری خود شوید.
            </p>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setShowLoginModal(false)}
                className="flex-1 rounded-2xl border border-gray-200 py-3 font-medium text-gray-600 hover:bg-gray-50"
              >
                بعداً
              </button>

              <button
                onClick={() => navigate("/login")}
                className="flex-1 rounded-2xl bg-[#9B0EE1] py-3 font-bold text-white hover:bg-[#8610c2]"
              >
                ورود به حساب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsCard;
