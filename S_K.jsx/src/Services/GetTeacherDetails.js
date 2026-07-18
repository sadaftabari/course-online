import { axiosInstance } from "./interceptor";

async function GetTeacherDetails(id) {
    try {
      const { data } = await axiosInstance.get(
        "/Home/GetTeacherDetails",
        {
          params: { id },
        }
      );
  
      return data;
    } catch (error) {
      console.error("Error fetching teacher details:", error);
  
      if (error.response) {
        throw new Error(
          error.response.data.message ||
            "خطا در دریافت اطلاعات استاد"
        );
      } else if (error.request) {
        throw new Error("عدم دریافت پاسخ از سرور");
      } else {
        throw new Error("خطای نامشخص");
      }
    }
  }

export { GetTeacherDetails };
