import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addOverview } from "../Services/addOverview";

export const useAddOverview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addOverview,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
  });
};