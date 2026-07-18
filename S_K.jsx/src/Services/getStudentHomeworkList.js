import { axiosInstance } from "./interceptor";

export const getStudentHomeworkList = async () => {
  const response = await axiosInstance.get("/Session/StudentHomeworkList");

  return response.data;
};