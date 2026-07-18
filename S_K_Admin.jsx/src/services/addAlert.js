import { axiosInstance } from "./interceptor";

export const addAlert = async (data) => {
  const response = await axiosInstance.post("/v2/notification/alert/add", data);

  return response.data;
};