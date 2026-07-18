import { axiosInstance } from "./interceptor";

export const deleteCourseLike = async (CourseLikeId) => {
  try {
    const formData = new FormData();
    formData.append("CourseLikeId", CourseLikeId);

    const { data } = await axiosInstance.delete(
      "/Course/DeleteCourseLike",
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