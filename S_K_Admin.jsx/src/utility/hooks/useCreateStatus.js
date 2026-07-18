// hooks/useCreateTerm.js

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postCreateStatus } from "../../services/postCreateStatus";

export const useCreateStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postCreateStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["status-list"],
      });
    },
  });
};