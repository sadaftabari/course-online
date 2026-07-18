import { axiosInstance } from "./interceptor";

export const getDashboarsDatas = async () => {
  const { data } = await axiosInstance.get("/Report/DashboardReport");

  return data;
};