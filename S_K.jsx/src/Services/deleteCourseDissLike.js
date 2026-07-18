import { axiosInstance } from "./interceptor";

export const deleteCourseDissLike = async (CourseDissLikeId) => {
  try {
    const formData = new FormData();
    formData.append("CourseDissLikeId", CourseDissLikeId);

    const { data } = await axiosInstance.delete(
      "/Course/DeleteCourseDissLike",
      {
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error deleting course like:", error);

    if (error.response) {
      throw new Error(
        error.response.data.message || "خطا در حذف لایک دوره"
      );
    } else {
      throw new Error("خطای شبکه");
    }
  }
};