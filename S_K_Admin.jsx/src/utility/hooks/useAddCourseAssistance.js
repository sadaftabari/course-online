import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postAddcourseAssistance } from "../../services/postAddcourseAssistance";

export const useAddCourseAssistance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postAddcourseAssistance,

    onSuccess: () => {
      
      queryClient.invalidateQueries({ queryKey: ["course-assistance"] });
    },
  });
};