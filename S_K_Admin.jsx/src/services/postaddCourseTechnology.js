import { axiosInstance } from "./interceptor";

export const postaddCourseTechnology = async ({ courseId, technologies }) => {
  const response = await axiosInstance.post(
    `/Course/AddCourseTechnology?courseId=${courseId}`,
    technologies
  );

  return response.data;
};