
import { axiosInstance } from "./interceptor";

export const getUserPayList = async ({ StudentId, CourseId }) => {
  const params = {
    StudentId,
  };

  if (CourseId) {
    params.CourseId = CourseId;
  }

  const { data } = await axiosInstance.get("/CoursePayment/UserPayList", {
    params,
  });

  return data;
};