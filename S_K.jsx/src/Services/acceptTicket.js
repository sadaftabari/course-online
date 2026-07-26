import { axiosInstance } from "./interceptor";

export const acceptTicket = async (ticketId) => {
  const { data } = await axiosInstance.patch(
    `/ticket/closeTicket/${ticketId}`,
    {
      status: "closed",
      reason: "problem solved",
    }
  );

  return data;
};