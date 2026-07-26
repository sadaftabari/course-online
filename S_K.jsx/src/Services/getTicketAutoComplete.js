import { axiosInstance } from "./interceptor";

export const getTicketAutoComplete = async (text) => {
  const response = await axiosInstance.get(
    `/ticket/autoComplete/${text}`
  );

  return response.data;
};