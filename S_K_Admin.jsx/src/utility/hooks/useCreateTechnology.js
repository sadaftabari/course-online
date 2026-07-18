import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCreateTechnology } from "../../services/addCreateTechnology";

export const useCreateTechnology = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCreateTechnology,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseTechnologies"],
      });
    },
  });
};