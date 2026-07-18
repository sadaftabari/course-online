import { axiosInstance } from "./interceptor";

export const getBuildingById = async (id) => {
  const { data } = await axiosInstance.get(`/Building/${id}`);
  return data;
};