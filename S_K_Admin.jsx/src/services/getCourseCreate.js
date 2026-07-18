import { axiosInstance } from "./interceptor";

export const getCourseCreate = async () => {
  const { data } = await axiosInstance.get("/Course/GetCreate");
  return data;
};