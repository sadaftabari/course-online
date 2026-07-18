import { useQuery } from "@tanstack/react-query";
import { getStudentScheduleById } from "../../services/getStudentScheduleById";

export const useStudentScheduleById = (SchedualId) => {
  return useQuery({
    queryKey: ["studentSchedule", SchedualId],
    queryFn: () => getStudentScheduleById(SchedualId),
    enabled: !!SchedualId,
  });
};