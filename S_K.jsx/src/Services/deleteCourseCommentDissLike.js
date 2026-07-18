import { axiosInstance } from "./interceptor";

export const deleteCourseCommentDissLike = async (id) => {
  try {
    const { data } = await axiosInstance.delete(
      "/Course/DeleteCourseCommentDissLike",
        {},
      {
        params: {
          CourseCommandId: id,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error deleting course comment diss like:", error);

    if (error.response) {
      throw new Error(
        error.response.data?.message ||
        "خطا در حذف دیس لایک کامنت"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای نامشخص در ارسال درخواست");
    }
  }
};