import { axiosInstance } from "./interceptor";

export const PostCourseReply = async (ReplyData) => {
  console.log("sending body:", ReplyData);

  try {
    const formData = new FormData();

    formData.append("Title", ReplyData.title);
    formData.append("Describe", ReplyData.describe);
    formData.append("CourseId", ReplyData.courseId);
    formData.append("CommentId", ReplyData.commentId);

    const { data } = await axiosInstance.post(
      "/Course/AddReplyCourseComment",
      formData
    );

    console.log(3344333333333);

    return data;
  } catch (error) {
    console.error("Error posting course comment:", error);

    if (error.response) {
      throw new Error(
        error.response.data.message || "خطا در ثبت کامنت"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای نامشخص در ارسال درخواست");
    }
  }
};