import { useQuery } from "@tanstack/react-query";
import { getTeacherSchedules } from "../../services/getTeacherSchedules";

export const useTeacherSchedules = (startDate, endDate) => {
  return useQuery({
    queryKey: [
      "teacherSchedules",
      startDate,
      endDate
    ],

    queryFn: () =>
      getTeacherSchedules({
        startDate,
        endDate
      }),

    // enabled: !!startDate && !!endDate
  });
};