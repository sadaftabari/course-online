import { axiosInstance } from "./interceptor";

export const seenMessage = async (messageId) => {
  const response = await axiosInstance.patch(`/message/seen/${messageId}`);
  return response.data;
};