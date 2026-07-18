import { axiosInstance } from "./interceptor";

export const getNewsCategories = async () => {
  const { data } = await axiosInstance.get("/News/GetListNewsCategory");

  return data;
};