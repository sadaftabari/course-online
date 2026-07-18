import { axiosInstance } from "./interceptor";

export const PostNewsLike = async (newsId) => {
  const { data } = await axiosInstance.post(
    `/News/NewsLike/${newsId}`
  );

  return data;
};