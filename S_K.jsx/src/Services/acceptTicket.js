import { axiosInstance } from "./interceptor";

export const acceptTicket = async (ticketId) => {
  const { data } = await axiosInstance.patch(`/ticket/acceptTicket/${ticketId}`);

  return data;
};