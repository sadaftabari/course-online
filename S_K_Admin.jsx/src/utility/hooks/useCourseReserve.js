import { useQuery } from "@tanstack/react-query";
import { getCourseReserve } from "../../services/getCourseReserve";

export const useCourseReserve = () => {
  return useQuery({
    queryKey: ["courseReserve"],
    queryFn: getCourseReserve,
  });
};