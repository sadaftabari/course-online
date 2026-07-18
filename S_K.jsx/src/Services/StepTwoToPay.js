import { axiosInstance } from "./interceptor";

export const StepTwoToPay = async ({ reserveId, Authority }) => {
    const { data } = await axiosInstance.patch(
        `/NewVersion/CoursePayment/StepTwoToPay/${reserveId}`,
        {
            Authority
        }
    );

    return data;
};