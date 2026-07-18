import { axiosInstance } from "./interceptor";

export const StepOneToPay = async ({ reserveId }) => {
    const { data } = await axiosInstance.patch(
        `/NewVersion/CoursePayment/StepOneToPay/${reserveId}`,
        {
            callbackUrl:"http://localhost:5173/dashboard/payment/result"
        }
    );

    return data;
};