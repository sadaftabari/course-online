import { axiosInstance } from "./interceptor";
  
export const getCourseById = async (id) => {
  const { data } = await axiosInstance.get(`/Course/${id}`);
  return data;
};