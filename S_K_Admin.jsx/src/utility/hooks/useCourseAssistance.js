import { useQuery } from "@tanstack/react-query";
import { getCourseAssistance } from "../../services/getCourseAssistance";

export const useCourseAssistance = () => {
  return useQuery({
    queryKey: ["course-assistance"],
    queryFn: getCourseAssistance,
  });
};