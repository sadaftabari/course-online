import { axiosInstance } from "./interceptor";

export const getCourseDetailGroup = async ({ TeacherId, CourseId }) => {
  const response = await axiosInstance.get(
    `/CourseGroup/GetCourseGroup`,
    {
      params: {
        TeacherId,
        CourseId,
      },
    }
  );

  return response.data;
};