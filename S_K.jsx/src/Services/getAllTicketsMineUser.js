import { axiosInstance } from "./interceptor";

export const getAllTicketsMineUser = async ({
  pageNumber = 0,
  perPage = 10,
}) => {
  const response = await axiosInstance.get("/ticket/AllTicketsMineUser", {
    params: {
      pageNumber,
      perPage,
    },
  });

  return response.data;
};