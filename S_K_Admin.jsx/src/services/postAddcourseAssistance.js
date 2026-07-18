import { axiosInstance } from "./interceptor";

export const postAddcourseAssistance = async (data) => {
  const response = await axiosInstance.post("/CourseAssistance", data);
  return response.data;
};
