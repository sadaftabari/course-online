import { axiosInstance } from "./interceptor";

export const postaddUserAccess = async ({ userId, roleId }) => {
  const { data } = await axiosInstance.post("/User/AddUserAccess", {
    userId,
    roleId,
  });

  return data;
};