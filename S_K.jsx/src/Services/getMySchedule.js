import { axiosInstance } from "./interceptor";

export const getMySchedule = async () => {
  const response = await axiosInstance.get("/Schedual/GetMine");
  return response.data;
};