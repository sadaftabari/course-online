// utility/hooks/useGetSessionHomeWork.js
import { useQuery } from "@tanstack/react-query";
import { getSessionHomeWork } from "../../services/getSessionHomeWork";

export const useGetSessionHomeWork = (sessionId) => {
  return useQuery({
    queryKey: ["sessionHomeWork", sessionId],
    queryFn: () => getSessionHomeWork(sessionId),
    enabled: !!sessionId,
  });
};