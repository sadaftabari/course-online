import  { axiosInstance } from "./interceptor";

export const addAssistanceWork = async (data) => {
  const response = await axiosInstance.post("/AssistanceWork", data);

  return response.data;
};