import { axiosInstance } from "./interceptor";

export const PostCourseLike = async (id) => {
  try {
    const { data } = await axiosInstance.post(
      "/Course/AddCourseLike",
      null,
      {
        params: {
          CourseId: id,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error posting course like:", error);

    if (error.response) {
      console.error("Error response data:", error.response.data);
      console.error("Error response status:", error.response.status);

      throw new Error(
        error.response.data.message || "خطا در ثبت لایک دوره"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای نامشخص در ارسال درخواست");
    }
  }
};