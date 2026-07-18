
import { useQuery } from "@tanstack/react-query";
import { getStatusList } from "../../services/getStatusList";


export const useStatusList = (params) => {
  return useQuery({
    queryKey: ["status-list", params],
    queryFn: () => getStatusList(),
  });
};