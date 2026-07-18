import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addAssistanceWork } from "../../services/addAssistanceWork";

export const useAddAssistanceWork = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addAssistanceWork,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["assistance-work"],
      });
    },
  });
};