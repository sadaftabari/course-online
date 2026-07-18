import { useQuery } from "@tanstack/react-query";
import { getUserManagement } from "../../services/getUserManagement";

export const useUserManagement = (filters) => {
  return useQuery({
    queryKey: ["user-mannage", filters],
    queryFn: () => getUserManagement(filters),
    keepPreviousData: true,
  });
};