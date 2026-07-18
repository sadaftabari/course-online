import { axiosInstance } from "./interceptor";

export const addCourseUserHomeWork = async (data) => {
  const response = await axiosInstance.post(
    "/Session/AddCourseUserHomeWork",
    data
  );

  return response.data;
};