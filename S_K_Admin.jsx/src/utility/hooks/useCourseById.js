import { useQuery } from "@tanstack/react-query";
import { getCourseById } from "../../services/getCourseById";

export const useCourseById = (id) => {
  return useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourseById(id),
    enabled: !!id, 
    staleTime: 1000 * 60 * 5, 
  });
};