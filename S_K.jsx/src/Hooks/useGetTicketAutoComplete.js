import { useQuery } from "@tanstack/react-query";
import { getTicketAutoComplete } from "../Services/getTicketAutoComplete";

export const useGetTicketAutoComplete = (text) => {
  return useQuery({
    queryKey: ["ticketAutoComplete", text],
    queryFn: () => getTicketAutoComplete(text),
    enabled: !!text,
  });
};