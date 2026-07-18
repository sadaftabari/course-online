import { axiosInstance } from "./interceptor";

export const updateClassRoom = async (data) => {
  const response = await axiosInstance.put("/ClassRoom", data);

  return response.data;
};