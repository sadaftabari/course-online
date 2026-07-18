import { useQuery } from "@tanstack/react-query";
import { getCourseReplyComments } from "../../services/getCourseReplyComments";

export const useCourseReplyComments = (CourseId, CommentId) => {
  return useQuery({
    queryKey: ["courseReplyComments", CourseId, CommentId],
    queryFn: () => getCourseReplyComments(CourseId, CommentId),
    enabled: !!CourseId && !!CommentId,
  });
};