import { axiosInstance } from "./interceptor";

export const PostNewsDisLike = async (newsId) => {
  const { data } = await axiosInstance.post(
    `/News/NewsDissLike/${newsId}`
  );

  return data;
};