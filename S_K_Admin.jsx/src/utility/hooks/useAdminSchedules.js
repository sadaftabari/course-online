import { useQuery } from "@tanstack/react-query";
import { getAdminSchedules } from "../../services/getAdminSchedules";

export const useAdminSchedules = (startDate, endDate) => {
  return useQuery({
    queryKey: [
      "adminSchedules",
      startDate,
      endDate
    ],

    queryFn: () =>
      getAdminSchedules({
        startDate,
        endDate
      }),

    // enabled: !!startDate && !!endDate
  });
};