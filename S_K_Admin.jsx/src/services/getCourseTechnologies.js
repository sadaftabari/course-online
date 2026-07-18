import { axiosInstance } from "./interceptor";

export const getCourseTechnologies = async () => {
  const { data } = await axiosInstance.get("/Technology");

  return data;
};