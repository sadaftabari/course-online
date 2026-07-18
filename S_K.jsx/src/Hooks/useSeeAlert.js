import { useMutation, useQueryClient } from "@tanstack/react-query";
import { seeAlert } from "../Services/seeAlert";

export const useSeeAlert = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => seeAlert(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myAlerts"],
      });

      queryClient.invalidateQueries({
        queryKey: ["myNoSeenAlerts"],
      });
    },
  });
};