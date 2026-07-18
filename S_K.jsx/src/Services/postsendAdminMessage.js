import { axiosInstance } from "./interceptor";

export const postsendAdminMessage = async (messageData) => {
  const { data } = await axiosInstance.post(
    "/ticket/message/sendSupport",
    messageData
  );

  return data;
};