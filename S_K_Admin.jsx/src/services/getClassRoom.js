import { axiosInstance } from "./interceptor";

export const getClassRoom = async () => {
  const response = await axiosInstance.get(
    `/ClassRoom`);

  return response.data;
};