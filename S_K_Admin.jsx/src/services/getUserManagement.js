import { axiosInstance } from "./interceptor";

export const getUserManagement = async (params) => {
  const response =  await axiosInstance.get("/User/UserMannage", {
    params,
  });

  return response.data;
};