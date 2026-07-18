import { axiosInstance } from "./interceptor";

export const getNewsComments = async (newsId) => {
  const { data } = await axiosInstance.get("/News/GetNewsComments", {
    params: { NewsId: newsId },
  });

  return data;
};