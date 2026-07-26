import { useQuery } from "@tanstack/react-query";
import { getMyAlerts } from "../Services/getMyAlerts";

export const useGetMyAlerts = () => {
  return useQuery({
    queryKey: ["myAlerts"],
    queryFn: getMyAlerts,

  });
};