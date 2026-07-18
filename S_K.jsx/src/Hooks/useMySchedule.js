// src/utility/hooks/useMySchedule.js
import { useQuery } from "@tanstack/react-query";
import { getMySchedule } from "../Services/getMySchedule";

export const useMySchedule = () => {
  return useQuery({
    queryKey: ["my-schedule"],
    queryFn: getMySchedule,
  });
};