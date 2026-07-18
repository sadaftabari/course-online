import { axiosInstance } from "./interceptor";

export const getCourseAssistance = async () => {
  const { data } = await axiosInstance.get("/CourseAssistance");
  return data;
};