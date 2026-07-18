import { useQuery } from "@tanstack/react-query";
import { getCourseCommentManagement } from "../../services/getCourseCommentManagement";

const useCourseCommentManagement = (params) => {
  return useQuery({
    queryKey: ["course-comment-management", params],
    queryFn: () => getCourseCommentManagement(params),
    keepPreviousData: true
  });
};

export default useCourseCommentManagement;