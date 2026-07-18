import { axiosInstance } from "./interceptor";

export const getCourseGroupDetails = async (id) => {
  if (!id) return null;

  const { data } = await axiosInstance.get("/CourseGroup/Details", {
    params: {
      Id: id,
    },
  });

  return data;
};