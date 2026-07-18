
import { useQuery } from "@tanstack/react-query";
import { getUserPayList } from "../../services/getUserPayList";

export const useUserPayList = ({ StudentId, CourseId }) => {
  return useQuery({
    queryKey: ["user-pay-list", StudentId, CourseId],
    queryFn: () => getUserPayList({ StudentId, CourseId }),
    enabled: !!StudentId, 
  });
};