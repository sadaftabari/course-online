import { axiosInstance } from "./interceptor";

export const updateTechnology = async (body) => {
  const { data } = await axiosInstance.put("/Technology", body);
  return data;
};