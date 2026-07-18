import { useQuery } from "@tanstack/react-query";
import { getCourseCreate } from "../../services/getCourseCreate";

export const useCourseCreate = () => {
  return useQuery({
    queryKey: ["course-create"],
    queryFn: getCourseCreate
  });
};