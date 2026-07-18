import { axiosInstance } from "./interceptor";

export const getMyNoSeenAlerts = async () => {
  const response = await axiosInstance.get("/v2/notification/alert/mineNoSeen");

  return response.data;
};