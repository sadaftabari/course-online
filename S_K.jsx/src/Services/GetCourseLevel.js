import { axiosInstance } from "./interceptor";

async function GetCourseLevel() { 
    try {
        const {data} = await axiosInstance.get("/CourseLevel/GetAllCourseLevel");

        return data;

    } catch (error) {
        console.error("Error fetching courses:", error);

        if (error.response) {
            console.error("Error response data:", error.response.data);
            console.error("Error response status:", error.response.status);
            console.error("Error response headers:", error.response.headers);
            throw new Error(error.response.data.message || "خطا در دریافت لیست صطح از سرور");
        } else if (error.request) {
            console.error("Error request:", error.request);
            throw new Error("عدم دریافت پاسخ از سرور");
        } else {
            throw new Error("خطای نامشخص در هنگام ارسال درخواست");
        }
    }
}

export { GetCourseLevel };
