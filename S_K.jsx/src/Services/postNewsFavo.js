import { axiosInstance } from "./interceptor";

export const postNewsFavo = async (id) => {
  try {
    const { data } = await axiosInstance.post(
      `/News/AddFavoriteNews?NewsId=${id}`
    );
    return data;
  } catch (error) {
    console.error("Error adding favorite news:", error.response?.data || error);
    throw error;
  }
};