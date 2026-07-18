import { useMutation, useQueryClient } from "@tanstack/react-query";
import updateCourseAssistance from "../../services/updateCourseAssistance";

export const useEditCourseAssistance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCourseAssistance,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["course-assistance"],
      });
    },
  });
};