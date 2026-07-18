import { axiosInstance } from "./interceptor";

async function PostLogin(phoneOremail, password, rememberMe) {
    try {
        console.log("phoneOremail433", phoneOremail);
        console.log("password433", password);
        console.log("rememberMe", rememberMe);

        const { data } = await axiosInstance.post("/Sign/Login", {
            password: password,
            phoneOrGmail: phoneOremail,
            rememberMe: rememberMe

        });
        console.log("data", data);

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

export { PostLogin };
