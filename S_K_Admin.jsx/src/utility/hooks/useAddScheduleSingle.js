import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addScheduleSingle } from "../../services/addScheduleSingle";

export const useAddScheduleSingle = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: ({ currentCurseId, data }) =>
      addScheduleSingle({
        currentCurseId,
        data
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["adminSchedules"],
      });

      queryClient.invalidateQueries({
        queryKey: ["course"],
      });
    },

  });
};