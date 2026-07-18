import { useQuery } from "@tanstack/react-query";
import { getTerm } from "../../services/getTerm";

export const useTerm = () => {
  return useQuery({
    queryKey: ["term-list"],
    queryFn: () => getTerm(),
   
  });
};