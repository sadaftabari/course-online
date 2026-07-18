import { useQuery } from "@tanstack/react-query";
import { getCourseDetailGroup } from "../../services/getCourseDetailGroup";

export const useGetCourseGroup = (TeacherId, CourseId) => {
  return useQuery({
    queryKey: ["courseGroup", TeacherId, CourseId],
    queryFn: () => getCourseDetailGroup({ TeacherId, CourseId }),
    enabled: !!TeacherId && !!CourseId, 
  });
};