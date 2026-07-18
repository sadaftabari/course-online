import { axiosInstance } from "./interceptor";

export const postsendUserMessage = async (messageData) => {
  const { data } = await axiosInstance.post(
    "/ticket/message/sendUser",
    messageData
  );

  return data;
};