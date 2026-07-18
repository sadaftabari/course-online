import { useQuery } from "@tanstack/react-query";
import { getBuildingById } from "../../services/getBuildingById";

export const useBuildingbyId = (id) => {
  return useQuery({
    queryKey: ["buildingDetail", id],
    queryFn: () => getBuildingById(id),
    enabled: !!id,
  });
};