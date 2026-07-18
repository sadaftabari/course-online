import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addSessionHomeWork } from "../../services/addSessionHomeWork";

export const useAddSessionHomeWork = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addSessionHomeWork,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["sessionHomeWork"],
      });

    
    },
  });
};