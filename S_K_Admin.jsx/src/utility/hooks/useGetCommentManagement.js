import { useQuery } from "@tanstack/react-query";
import { getCommentManagement } from "../../services/getCommentManagement";

export const useGetCommentManagement = (params) => {
  return useQuery({
    queryKey: ["course-comment-Management", params],
    queryFn: () => getCommentManagement(params),
    keepPreviousData: true,
  });
};