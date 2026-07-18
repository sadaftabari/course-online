import { axiosInstance } from "./interceptor";

export const getCoursePaymentDetails = async (id) => {
  const { data } = await axiosInstance.get(`/CoursePayment/${id}`);
  return data;
};