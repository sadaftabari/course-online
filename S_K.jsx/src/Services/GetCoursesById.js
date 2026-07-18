import { axiosInstance } from "./interceptor";

async function GetCoursesById(id) {
  try {
    const { data } = await axiosInstance.get(
      `/Home/GetCourseDetails`,
      {
        params: {
          CourseId: id,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error fetching course:", error);

    if (error.response) {
      throw new Error(
        error.response.data.message || "خطا در دریافت دوره"
      );
    }

    throw new Error("خطا در ارتباط با سرور");
  }
}

export { GetCoursesById };