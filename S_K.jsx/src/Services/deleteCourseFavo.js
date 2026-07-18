import { axiosInstance } from "./interceptor";

export const deleteCourseFavo = async (CourseFavoriteId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", CourseFavoriteId);

  const { data } = await axiosInstance.delete(
    "/Course/DeleteCourseFavorite",
    {
      data: formData,
    }
  );

  return data;
};