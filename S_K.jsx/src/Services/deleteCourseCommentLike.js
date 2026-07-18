import { axiosInstance } from "./interceptor";

export const deleteCourseCommentLike = async (id) => {
  try {
    const { data } = await axiosInstance.delete(
      "/Course/DeleteCourseCommentLike",
      null,
      {
        params: {
          CourseCommandId: id,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error deleting course comment like:", error);

    if (error.response) {
      throw new Error(
        error.response.data?.message ||
        "خطا در حذف لایک کامنت"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای نامشخص در ارسال درخواست");
    }
  }
};