import { useQuery } from "@tanstack/react-query";
import { getAssistanceWork } from "../../services/getAssistanceWork";

export const useAssistanceWork = () => {
  return useQuery({
    queryKey: ["assistance-work"],
    queryFn: () => getAssistanceWork(),
   
  });
};