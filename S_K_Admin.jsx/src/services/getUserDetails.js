import { axiosInstance } from "./interceptor";

export const getUserDetails = async (userId) => {
  const { data } = await axiosInstance.get(`/User/UserDetails/${userId}`);
  return data;
};
