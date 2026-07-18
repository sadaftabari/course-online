import { axiosInstance } from "./interceptor";

export const PostCourseCommentDissLike = async (id) => {
  try {
    const { data } = await axiosInstance.post(
      "/Course/AddCourseCommentDissLike",
      null,
      {
        params: {
          CourseCommandId: id,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error posting course diss like:", error);

    if (error.response) {
      throw new Error(
        error.response.data?.message ||
        "خطا در ثبت دیس لایک کامنت"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای نامشخص در ارسال درخواست");
    }
  }
};