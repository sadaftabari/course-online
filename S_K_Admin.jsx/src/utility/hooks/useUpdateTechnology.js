import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTechnology } from "../../services/updateTechnology";

export const useUpdateTechnology = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTechnology,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseTechnologies"],
      });
    },
  });
};