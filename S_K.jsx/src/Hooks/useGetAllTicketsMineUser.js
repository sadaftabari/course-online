import { useQuery } from "@tanstack/react-query";
import { getAllTicketsMineUser } from "../Services/getAllTicketsMineUser";

export const useGetAllTicketsMineUser = ({
  pageNumber = 0,
  perPage = 10,
}) => {
  return useQuery({
    queryKey: ["allTicketsMineUser", pageNumber, perPage],

    queryFn: () =>
      getAllTicketsMineUser({
        pageNumber,
        perPage,
      }),

    keepPreviousData: true,
  });
};