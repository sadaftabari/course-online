import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postsendAdminMessage } from "../../services/postsendAdminMessage";

export const useSendAdminMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postsendAdminMessage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["chatDetailUser"],
      });

  
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
  });
};