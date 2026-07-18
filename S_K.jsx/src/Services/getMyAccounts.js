import { axiosInstance } from "./interceptor";

export const getMyAccounts = async () => {
  const response = await axiosInstance.get("/v2/multiAccount/myAccounts");

  return response.data;
};