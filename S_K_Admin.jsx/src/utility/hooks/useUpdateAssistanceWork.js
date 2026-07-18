import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAssistanceWork } from "../../services/updateAssistanceWork";

export const useUpdateAssistanceWork = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAssistanceWork,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["assistance-work"],
      });
    },
  });
};