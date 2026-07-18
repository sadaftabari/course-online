import { useMutation, useQueryClient } from "@tanstack/react-query";
import { acceptTicket } from "../Services/acceptTicket";

export const useAcceptTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ticketId) => acceptTicket(ticketId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["allTicketsMineUser"],
      });

      queryClient.invalidateQueries({
        queryKey: ["chatDetailUser"],
      });
    },
  });
};