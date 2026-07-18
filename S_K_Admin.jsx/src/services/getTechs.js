import { axiosInstance } from "./interceptor";

export const getTechs = async () => {
  const response = await axiosInstance.get(
    `/Technology`);

  return response.data;
};