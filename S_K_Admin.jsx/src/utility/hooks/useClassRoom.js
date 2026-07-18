import { useQuery } from "@tanstack/react-query";
import { getClassRoom } from "../../services/getClassRoom";

export const useClassRoom = () => {
  return useQuery({
    queryKey: ["classroom-list"],
    queryFn: () => getClassRoom(),
   
  });
};