
import { axiosInstance } from "./interceptor";

export const getAllTicketsMine = async () => {
  try {
    const { data } = await axiosInstance.get("/ticket/AllTicketsMine");
    return data;
  } catch (error) {
    console.error("Error fetching tickets:", error);

    if (error.response) {
      throw new Error(
        error.response.data.message || "خطا در دریافت تیکت‌ها"
      );
    } else if (error.request) {
      throw new Error("عدم دریافت پاسخ از سرور");
    } else {
      throw new Error("خطای ناشناخته");
    }
  }
};