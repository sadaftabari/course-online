import { axiosInstance } from "./interceptor";

export const seeAlert = async (id) => {
  const response = await axiosInstance.patch(`/v2/notification/alert/see/${id}`);

  return response.data;
};