import { axiosInstance } from "./interceptor";

export const acceptTicket = async (ticketId) => {
  const response = await axiosInstance.patch(`/ticket/acceptTicket/${ticketId}`);

  return response.data;
};