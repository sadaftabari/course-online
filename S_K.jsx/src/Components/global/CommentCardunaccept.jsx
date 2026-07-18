const CommentCardunaccept = ({ comment }) => {
 const userdata = JSON.parse(localStorage.getItem("userdata"));
const fName = userdata?.fName?.trim();
const lName = userdata?.lName?.trim();
console.log("userdata",userdata);


const fullName =
  fName || lName
    ? `${fName || ""} ${lName || ""}`.trim()
    : userdata?.email;

  return (
    <div className="bg-[#9B0EE1] border border-[#E5E5E5] rounded-3xl p-6 opacity-70">
      <div className="flex justify-between">
        <div className="flex items-start gap-3">
          <img
            src={comment.pictureAddress || "/user.jfif"}
            alt="avatar"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="text-right">
            <h4 className="font-bold text-gray-900 text-lg">
            {fullName}
            </h4>

            <h5 className="mt-1 text-gray-800 font-semibold">
              {comment.title}
            </h5>

            <p className="mt-2 text-[#1F1F1F] font-bold text-[18px] leading-relaxed">
              {comment.describe}
            </p>
          </div>
        </div>

        <span className="text-[#909090] text-sm whitespace-nowrap">
          {comment.insertDate
            ? new Date(comment.insertDate).toLocaleDateString("fa-IR")
            : "در انتظار تایید"}
        </span>
      </div>

      {/* status badge */}
      <div className="mt-4 text-left">
        <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
          در انتظار تایید
        </span>
      </div>
    </div>
  );
};

export default CommentCardunaccept;