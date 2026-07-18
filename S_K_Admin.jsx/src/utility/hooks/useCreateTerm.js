
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postCreateTerm } from "../../services/postCreateTerm";

export const useCreateTerm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postCreateTerm,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["term-list"],
      });
    },
  });
};