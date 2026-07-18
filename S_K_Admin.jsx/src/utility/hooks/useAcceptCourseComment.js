import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PostAcceptCourseComment } from "../../services/PostAcceptCourseComment";




export const useAcceptCourseComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostAcceptCourseComment,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["course-comment-management"]
      });
    }
  });
};