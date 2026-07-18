import { axiosInstance } from "./interceptor";

async function GetMyNewsComments() {
  try {
    const { data } = await axiosInstance.get(
      `/SharePanel/GetMyNewsComments`
    );
    console.log("GetMyCoursesComments",data)
    return data;
  } catch (error) {
    console.error("Error fetching course:", error);

    if (error.response) {
      throw new Error(
        error.response.data.message || "خطا در دریافت خبر"
      );
    }

    throw new Error("خطا در ارتباط با سرور");
  }
}

export { GetMyNewsComments };