import { axiosInstance } from "./interceptor";

async function PostRegisterComplete(phone, password, email) {
    try {
        console.log("email433", email.email);
        console.log("password433", password);
        console.log("phone433", phone);

        const formData = new FormData();

        formData.append("password", password);
        formData.append("gmail", email.email);
        formData.append("phoneNumber", phone);

        const dataParams = {
            password: password,
            gmail: email,
            phoneNumber: phone
        }

        console.log(dataParams)

        const { data } = await axiosInstance.post("/Sign/Register", dataParams, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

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

export { PostRegisterComplete };
