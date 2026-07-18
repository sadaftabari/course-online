import { axiosInstance } from "./interceptor";

export const addClassRoom = async (data) => {
  const response = await axiosInstance.post("/ClassRoom", data);

  return response.data;
};