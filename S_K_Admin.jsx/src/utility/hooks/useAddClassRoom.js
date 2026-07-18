import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addClassRoom } from "../../services/addClassRoom";

export const useAddClassRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addClassRoom,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["classroom-list"],
      });
    },
  });
};