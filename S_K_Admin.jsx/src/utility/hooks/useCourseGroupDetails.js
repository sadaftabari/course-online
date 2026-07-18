import { useQuery } from "@tanstack/react-query";
import { getCourseGroupDetails } from "../../services/getCourseGroupDetails";

export const useCourseGroupDetails = (id) => {
  return useQuery({
    queryKey: ["course-group-details", id],
    queryFn: () => getCourseGroupDetails(id),
    enabled: !!id, 
  });
};