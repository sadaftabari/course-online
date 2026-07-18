import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postCreateCourseLevel } from "../../services/postCreateCourseLevel";

export const useCreateCourseLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postCreateCourseLevel,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courseLevels"] });
    },
  });
};