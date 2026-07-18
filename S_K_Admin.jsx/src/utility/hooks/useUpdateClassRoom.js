import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateClassRoom } from "../../services/updateClassRoom";

export const useUpdateClassRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateClassRoom,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["classroom-list"],
      });
    },
  });
};