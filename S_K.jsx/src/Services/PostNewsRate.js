import { axiosInstance } from "./interceptor";

export const PostNewsRate = async (newsId, rateNumber) => {
  const { data } = await axiosInstance.post(
    `/News/NewsRate?NewsId=${newsId}&RateNumber=${rateNumber}`
  );

  return data;
};