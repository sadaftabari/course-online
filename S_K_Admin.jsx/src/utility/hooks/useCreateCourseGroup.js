// hooks/useCreateCourseGroup.js

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postCreateCourseGroup } from "../../services/postCreateCourseGroup";

export const useCreateCourseGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postCreateCourseGroup,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["course-groups"],
      });
    },
  });
};