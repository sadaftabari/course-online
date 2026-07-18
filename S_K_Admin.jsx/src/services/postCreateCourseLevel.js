import { axiosInstance } from "./interceptor";


export const postCreateCourseLevel = async (data) => {
  const res = await axiosInstance.post("/CourseLevel", data);
  return res.data;
};