import { axiosInstance } from "./interceptor";

export const getDashboarTechnologiesDatas = async () => {
  const { data } = await axiosInstance.get("/Report/DashboardTechnologyReport");

  return data;
};