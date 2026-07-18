import  { axiosInstance } from "./interceptor";

export const updateAssistanceWork = async (data) => {
  const response = await axiosInstance.put("/AssistanceWork", data);

  return response.data;
};