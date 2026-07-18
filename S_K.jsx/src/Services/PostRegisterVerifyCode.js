import { axiosInstance } from "./interceptor";

async function PostRegisterVerifyCode(verifyCode, email) {
    try {
        console.log("email", email);

        const dataParams = {
            gmail: email,
            verifyCode: verifyCode
        }

        const { data } = await axiosInstance.post("/Sign/VerifyMessage", dataParams);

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

export { PostRegisterVerifyCode };
