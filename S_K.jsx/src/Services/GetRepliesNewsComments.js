import { axiosInstance } from "./interceptor";

async function GetRepliesNewsComments(id) {
    console.log("id in service", id);

    try {


        const { data } = await axiosInstance.get(
            `/News/GetRepliesComments`, {
            params: { id }
        }

        );
        return data;
    } catch (error) {
        console.error("Error fetching GetRepliesComments:", error);

        if (error.response) {
            console.error("Error response data:", error.response.data);
            console.error("Error response status:", error.response.status);
            console.error("Error response headers:", error.response.headers);
            throw new Error(error.response.data.message || "خطا در دریافت لیست دوره‌ها از سرور");
        } else if (error.request) {
            console.error("Error request:", error.request);
            throw new Error("عدم دریافت پاسخ از سرور");
        } else {
            throw new Error("خطای نامشخص در هنگام ارسال درخواست");
        }
    }
}

export { GetRepliesNewsComments };
