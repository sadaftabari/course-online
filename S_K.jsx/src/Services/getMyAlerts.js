import { axiosInstance } from "./interceptor";

export const getMyAlerts = async () => {
  const response = await axiosInstance.get("/v2/notification/alert/mineAll");

  return response.data;
};