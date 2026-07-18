import { axiosInstance } from "./interceptor";

export const addSessionHomeWork = async (data) => {
  const response = await axiosInstance.post(
    "/Session/AddSessionHomeWork",
    data
  );

  return response.data;
};