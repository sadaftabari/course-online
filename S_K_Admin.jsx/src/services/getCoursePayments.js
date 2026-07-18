import { axiosInstance } from "./interceptor";

const getCoursePayments = async (courseId) => {
    const { data } = await axiosInstance.get(`/CoursePayment`, {
        params: { CourseId: courseId }
    });
    return data;
};
export default getCoursePayments;