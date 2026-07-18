import { axiosInstance } from "./interceptor";

export const removeAccount = async (id) => {
  const response = await axiosInstance.patch(
    `/v2/multiAccount/removeAccount/${id}`
  );

  return response.data;
};