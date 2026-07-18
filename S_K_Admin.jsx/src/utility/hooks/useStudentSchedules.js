import { useQuery } from "@tanstack/react-query";
import { getStudentSchedules } from "../../services/getStudentSchedules";

export const useStudentSchedules = ({
  startDate,
  endDate,
  studentId
}) => {
  return useQuery({
    queryKey: [
      "studentSchedules",
      startDate,
      endDate,
      studentId
    ],

    queryFn: () =>
      getStudentSchedules({
        startDate,
        endDate,
        studentId
      }),

    enabled: !!studentId
  });
};