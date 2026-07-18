
import { useQuery } from "@tanstack/react-query";
import { getTermList } from "../../services/getTermList";

export const useTermList = (params) => {
  return useQuery({
    queryKey: ["term-list", params],
    queryFn: () => getTermList(),
  });
};