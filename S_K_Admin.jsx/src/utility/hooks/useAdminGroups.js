import { useQuery } from "@tanstack/react-query";
import { getAdminGroups } from "../../services/getAdminGroups";

export const useAdminGroups = () => {
  return useQuery({
    queryKey: ["admingroup-list"],
    queryFn: () => getAdminGroups(),
   
  });
};