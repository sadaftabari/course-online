import { axiosInstance } from "../../../New folder/src/Services/interceptor";

async function PostResetPass(setNewPassword,email,code) {
    try {
        console.log("email", email);

        const { data } = await axiosInstance.post(
            "/Sign/Reset",
            {
                newPassword: setNewPassword,
                gmail:email ,
                resetValue:code,
            }
        );

        return data;

    } catch (error) {
        console.error("ErrorpostSendVerifyMessage:", error);

        if (error.response) {
            console.error("Error response data:", error.response.data);
            console.error("Error response status:", error.response.status);
            console.error("Error response headers:", error.response.headers);
            throw new Error(error.response.data.message || "خطا در ارسال ");
        } else if (error.request) {
            console.error("Error request:", error.request);
            throw new Error("عدم دریافت پاسخ از سرور");
        } else {
            throw new Error("خطای نامشخص در هنگام ارسال درخواست");
        }
    }
}

export { PostResetPass };
