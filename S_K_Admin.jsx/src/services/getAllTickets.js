import { axiosInstance } from "./interceptor";

export const getAllTickets = async ({
  pageNumber = 0,
  perPage = 10,
  query = "",
}) => {
  const response = await axiosInstance.get("/ticket/AllTickets", {
    params: {
      pageNumber,
      perPage,
      query,
    },
  });

  return response.data;
};