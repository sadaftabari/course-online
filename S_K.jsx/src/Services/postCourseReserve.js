import { axiosInstance } from "./interceptor";

export const postCourseReserve = async (id) => {
  const { data } = await axiosInstance.post(
    `/CourseReserve/ReserveAdd`,
    {
      courseId: id
    }
  );

  return data;
};