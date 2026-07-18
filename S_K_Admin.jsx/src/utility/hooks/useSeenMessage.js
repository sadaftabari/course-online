
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { seenMessage } from "../../services/seenMessage";

export const useSeenMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: seenMessage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["chatDetailUser"],
      });

      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
  });
};