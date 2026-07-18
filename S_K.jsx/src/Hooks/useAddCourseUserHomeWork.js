import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCourseUserHomeWork } from "../Services/addCourseUserHomeWork";

export const useAddCourseUserHomeWork = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCourseUserHomeWork,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentHomeworkList"],
      });
    },
  });
};