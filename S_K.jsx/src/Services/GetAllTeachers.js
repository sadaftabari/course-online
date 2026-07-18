import { axiosInstance } from "./interceptor";

async function GetAllTeachers() { 
    try {
        const {data} = await axiosInstance.get("/Home/GetTeachers");

        return data;

    } catch (error) {
        console.error("Error fetching courses:", error);

        if (error.response) {

            throw new Error(error.response.data.message || "خطا در دریافت لیست دوره‌ها از سرور");
        } else if (error.request) {
            console.error("Error request:", error.request);
            throw new Error("عدم دریافت پاسخ از سرور");
        } else {
            throw new Error("خطای نامشخص در هنگام ارسال درخواست");
        }
    }
}

export { GetAllTeachers };
