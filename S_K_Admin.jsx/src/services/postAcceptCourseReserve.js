import { axiosInstance } from "./interceptor";

export const postAcceptCourseReserve = async (body) => {
  const { data } = await axiosInstance.post(
    "/CourseReserve/SendReserveToCourse",
    body
  );

  return data;
};