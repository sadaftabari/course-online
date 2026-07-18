import { useQuery } from "@tanstack/react-query";
import getNewsDetail from "../../services/getNewsDetail";

export const useNewsDetail = (id) => {
  return useQuery({
    queryKey: ["news-detail", id],
    queryFn: () => getNewsDetail(id),
    enabled: !!id
  });
};