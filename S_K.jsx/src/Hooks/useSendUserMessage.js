import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postsendUserMessage } from "../Services/postsendUserMessage";

export const useSendUserMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postsendUserMessage,

    onSuccess: () => {
      // اگر لیست پیام‌ها یا تیکت‌ها داری، اینجا رفرش کن
      queryClient.invalidateQueries({
        queryKey: ["ticketMessages"],
      });

      // در صورت نیاز:
      // queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
  });
};