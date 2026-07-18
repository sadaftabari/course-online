import { axiosInstance } from "./interceptor";

async function GetUserDetail() {
    try {
        const { data } = await axiosInstance.get(
            `/SharePanel/GetProfileInfo`
        );

        return data;
    } catch (error) {
        console.error("Error fetching user detail:", error);

        if (error.response) {
            throw new Error(
                error.response.data.message || "خطا در دریافت اطلاعات کاربر"
            );
        } else if (error.request) {
            throw new Error("عدم دریافت پاسخ از سرور");
        } else {
            throw new Error("خطای نامشخص در هنگام ارسال درخواست");
        }
    }
}

export { GetUserDetail };