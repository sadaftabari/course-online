import { axiosInstance } from "./interceptor";

export const addOverview = async (data) => {
  const response = await axiosInstance.post(
    "/ticket/ExistTicket/addOverview",
    data
  );

  return response.data;
};