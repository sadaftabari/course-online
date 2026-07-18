import { axiosInstance } from "./interceptor";

export const activeAccount = async (id) => {
  const response = await axiosInstance.patch(
    `/v2/multiAccount/activeAccount/${id}`
  );

  return response.data;
};