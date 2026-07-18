import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postAcceptCourseReserve } from "../../services/postAcceptCourseReserve";

export const useAcceptCourseReserve = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postAcceptCourseReserve,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseReserve"],
       
      });
    },
  });
};