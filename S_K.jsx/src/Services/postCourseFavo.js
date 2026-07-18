import { axiosInstance } from "./interceptor";


export const postCourseFavo = async (id) => {
  const { data } = await axiosInstance.post(
    "/Course/AddCourseFavorite",
    { courseId: id }
  );

  return data;
};