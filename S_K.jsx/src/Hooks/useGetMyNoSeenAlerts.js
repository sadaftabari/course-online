import { useQuery } from "@tanstack/react-query";
import { getMyNoSeenAlerts } from "../Services/getMyNoSeenAlerts";

export const useGetMyNoSeenAlerts = () => {
  return useQuery({
    queryKey: ["myNoSeenAlerts"],
    queryFn: getMyNoSeenAlerts,
        refetchInterval: 5000, 
    refetchOnWindowFocus: true,
  });
};