import { axiosInstance } from "./interceptor";

export const getDepartments = async () => {
  const response = await axiosInstance.get(
    `/Department`);

  return response.data;
};