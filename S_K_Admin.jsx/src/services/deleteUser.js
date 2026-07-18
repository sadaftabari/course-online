
import { axiosInstance } from "./interceptor";

export const deleteUser = async (userId) => {
  const { data } = await axiosInstance.delete(`/User/DeleteUser/${userId}`);
  return data;
};