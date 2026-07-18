import { axiosInstance } from "./interceptor";

export const getAssistanceWork = async () => {

  
  const { data } = await axiosInstance.get(`/AssistanceWork`);
  return data;
};