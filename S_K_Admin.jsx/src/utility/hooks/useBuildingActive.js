import { useMutation } from "@tanstack/react-query";
import { updateBuildingActive } from "../../services/updateBuildingActive";

export const useBuildingActive = () => {
  return useMutation({
    mutationFn: updateBuildingActive,



     onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["UserDetails"],
        queryKey: ["user-mannage"],
      });
    },
  });

 
  
};