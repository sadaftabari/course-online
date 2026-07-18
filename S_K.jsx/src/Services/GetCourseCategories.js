import { axiosInstance } from "./interceptor";

async function GetCourseCategories() { 
    try {
        const {data} = await axiosInstance.get("/Home/GetTechnologies");

        return data;

    } catch (error) {
        console.error("Error fetching courses:", error);

        if (error.response) {
            console.error("Error response data:", error.response.data);
            console.error("Error response status:", error.response.status);
            console.error("Error response headers:", error.response.headers);
            throw new Error(error.response.data.message || "خطا در دریافت لیست دسته بندی از سرور");
        } else if (error.request) {
            console.error("Error request:", error.request);
            throw new Error("عدم دریافت پاسخ از سرور");
        } else {
            throw new Error("خطای نامشخص در هنگام ارسال درخواست");
        }
    }
}

export { GetCourseCategories };
