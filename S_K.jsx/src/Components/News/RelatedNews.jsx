import { Eye, PenTool } from "lucide-react";
import { Link } from "react-router-dom";

const RelatedNews = ({ New }) => {
  const imageUrl = New.currentImageAddress
    ? `/${New.currentImageAddress}`
    : "/news-placeholder.jpg";

  const author =
    New.addUserFullName && New.addUserFullName !== "null null"
      ? New.addUserFullName
      : "نویسنده نامشخص";

  return (
    <div
      className="
        bg-white
        dark:bg-[#1a1a1a]
        rounded-4xl
        p-4
        shadow-[0px_0px_40px_0px_#48076814]
        dark:shadow-[0px_0px_40px_0px_#00000040]
        flex
        md:flex-row-reverse
flex-col

        gap-4
        items-center
      "
     
    >
      <div className="w-35 h-35 rounded-[28px] overflow-hidden shrink-0 bg-gray-300 dark:bg-gray-700"  style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
        
        
      </div>

      <div className="flex-1 flex flex-col justify-between h-35 text-right">
        <div>
          <h3 className="font-bold text-[16px] text-[#2F2F2F] dark:text-gray-200">
            {New.title}
          </h3>

          <div className="flex flex-row-reverse items-center gap-5 mt-4 text-[#4B4B4B] dark:text-gray-400">
            <div className="flex flex-row-reverse  items-center gap-1">
              <PenTool size={16} />
              <span className="text-[11px]">{author}</span>
            </div>

            <div className="flex flex-row-reverse items-center gap-1">
              <Eye size={18} />
              <span className="text-[11px]">
                <span>{(New.currentView || 0).toLocaleString("fa-IR")}</span>{" "}
                بازدید کننده
              </span>
            </div>
          </div>
        </div>

        <Link
          to={`/NewsDetail/${New.id}`}
          className="
            w-full
            h-10
            rounded-full
            border-2
            border-[#C026FF]
            dark:border-[#d07cff]
            text-[#C026FF]
            dark:text-[#d07cff]
            font-bold
            text-lg
            hover:bg-[#C026FF]
            dark:hover:bg-[#d07cff]
            hover:text-white
            transition-all
            flex
            items-center
            justify-center
          "
        >
          بیشتر بخوانید
        </Link>
      </div>
    </div>
  );
};

export default RelatedNews;
