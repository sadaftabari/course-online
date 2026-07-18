import { useQuery } from "@tanstack/react-query";
import getCourseComments from "../../services/getCourseComments";

export const useCourseComments = (courseId) => {
  return useQuery({
    queryKey: ["course-comments", courseId],
    queryFn: () => getCourseComments(courseId),
    enabled: !!courseId, 
  });
};