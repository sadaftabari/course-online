import { axiosInstance } from "./interceptor";


export const PostCourseRate = async (id, rate) => {
  try {
    const { data } = await axiosInstance.post(
      "/Course/SetCourseRating",
      null,
      {
        params: {
          CourseId: id,
          RateNumber: rate,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error posting course rate:", error);

    if (error.response) {
      console.error("Error response data:", error.response.data);
      console.error("Error response status:", error.response.status);

      throw new Error(
        error.response.data.message || "خطا در ثبت امتیاز دوره"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای نامشخص در ارسال درخواست");
    }
  }
};