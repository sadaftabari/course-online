import { axiosInstance } from "./interceptor";

export const createTicket = async (ticketData) => {
  const { data } = await axiosInstance.post(
    "/ticket/createTicket",
    ticketData
  );

  return data;
};