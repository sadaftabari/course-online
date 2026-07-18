import { axiosInstance } from "./interceptor";

export const editSecurity = async (data) => {
  const response = await axiosInstance.put("/SharePanel/EditSecurity",data);
  return response.data;
};