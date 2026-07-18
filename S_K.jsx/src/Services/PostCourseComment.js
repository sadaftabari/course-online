import { axiosInstance } from "./interceptor";

export const PostCourseComment = async (commentData) => {
  console.log("sending body:", commentData);

  try {
    const formData = new FormData();

    formData.append("Title", commentData.title);
    formData.append("Describe", commentData.describe);
    formData.append("CourseId", commentData.courseId);

    const { data } = await axiosInstance.post(
      "/Course/AddCommentCourse",
      formData
    );

    console.log(3333333333333333);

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