import { useQuery } from "@tanstack/react-query";
import { getAllTickets } from "../../services/getAllTickets";

export const useGetAllTickets = ({
  pageNumber = 0,
  perPage = 10,
  query = "",
}) => {
  return useQuery({
    queryKey: ["allTickets", pageNumber, perPage, query],
    queryFn: () =>
      getAllTickets({
        pageNumber,
        perPage,
        query,
      }),
    keepPreviousData: true,
  });
};