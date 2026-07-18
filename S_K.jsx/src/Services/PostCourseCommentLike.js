import { axiosInstance } from "./interceptor";

export const PostCourseCommentLike = async (id) => {
  try {
    const { data } = await axiosInstance.post(
      "/Course/AddCourseCommentLike",
      null,
      {
        params: {
          CourseCommandId: id,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error posting course like:", error);

    if (error.response) {
      throw new Error(
        error.response.data?.message ||
        "خطا در ثبت لایک کامنت"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای نامشخص در ارسال درخواست");
    }
  }
};