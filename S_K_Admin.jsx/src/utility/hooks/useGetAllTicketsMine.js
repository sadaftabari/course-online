// Hooks/useGetAllTicketsMine.js

import { useQuery } from "@tanstack/react-query";
import { getAllTicketsMine } from "../../services/getAllTicketsMine";

export const useGetAllTicketsMine = () => {
  return useQuery({
    queryKey: ["allTicketsMine"],
    queryFn: getAllTicketsMine,
  });
};