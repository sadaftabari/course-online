// hooks/useCreateTerm.js

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postUpdateStatus } from "../../services/postUpdateStatus";

export const useUpdateStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postUpdateStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["status-list"],
      });
    },
  });
};