import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postaddCourseTechnology } from "../../services/postaddCourseTechnology";

export const useAddCourseTechnology = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postaddCourseTechnology,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["course"],
      });
    },
  });
};