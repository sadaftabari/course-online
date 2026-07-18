import { axiosInstance } from "./interceptor";

export const DeleteCourseReserve = async (id) => {
  console.log(id);
  const { data } = await axiosInstance.delete(
    "/CourseReserve",
    {
      data: { id },
    }
  );

  return data;
};