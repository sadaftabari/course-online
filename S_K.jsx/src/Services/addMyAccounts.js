import { axiosInstance } from "./interceptor";

export const addMyAccounts = async (data) => {
  const response = await axiosInstance.post("/v2/multiAccount/addAccount",data);

  return response.data;
};