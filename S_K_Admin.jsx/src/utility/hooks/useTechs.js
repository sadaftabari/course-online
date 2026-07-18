import { useQuery } from "@tanstack/react-query";
import { getTechs } from "../../services/getTechs";

export const useTechs = () => {
  return useQuery({
    queryKey: ["courseTechnologies"],
    queryFn: () => getTechs(),
   
  });
};