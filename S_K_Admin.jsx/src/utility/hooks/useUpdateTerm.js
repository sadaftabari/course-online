// hooks/useCreateTerm.js

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postUpdateTerm } from "../../services/postUpdateTerm";

export const useUpdateTerm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postUpdateTerm,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["term-list"],
      });
    },
  });
};