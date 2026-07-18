import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTicket } from "../../services/createTicket";

export function useCreateTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTicket,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["allTickets"],
      });
    },
  });
}