import { axiosInstance } from "./interceptor";

export const getCourseReserve = async () => {
  const { data } = await axiosInstance.get("/CourseReserve");
  return data;
};