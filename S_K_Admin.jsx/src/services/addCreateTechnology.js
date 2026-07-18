import { axiosInstance } from "./interceptor";

export const addCreateTechnology = async (body) => {
  const { data } = await axiosInstance.post("/Technology", body);
  return data;
};