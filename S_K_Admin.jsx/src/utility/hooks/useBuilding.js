import { useQuery } from "@tanstack/react-query";
import { getBuilding } from "../../services/getBuilding";

export const useBuilding = () => {
  return useQuery({
    queryKey: ["building-list"],
    queryFn: () => getBuilding(),
   
  });
};