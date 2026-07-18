import { axiosInstance } from "./interceptor";

export const loginTelegram = async (code, phoneOrGmail) => {
  const response = await axiosInstance.post(
    `/Sign/LoginTelegram/${code}/${phoneOrGmail}`
  );

  return response.data;
};