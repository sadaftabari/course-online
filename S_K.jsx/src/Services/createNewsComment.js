import { axiosInstance } from "./interceptor";

export const createNewsComment = async (data) => {
  const response = await axiosInstance.post(
    "/News/CreateNewsComment",
    data
  );

  return response.data;
};