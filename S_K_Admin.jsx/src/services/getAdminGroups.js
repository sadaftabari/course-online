import { axiosInstance } from "./interceptor";

export const getAdminGroups = async () => {
  const response = await axiosInstance.get(
    `/group/mine`);

  return response.data;
};