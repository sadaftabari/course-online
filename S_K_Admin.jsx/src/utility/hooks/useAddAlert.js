import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addAlert } from "../../services/addAlert";

export const useAddAlert = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addAlert,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["alerts"],
      });
    },
  });
};