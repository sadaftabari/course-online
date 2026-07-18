import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNews } from "../../services/updateNews";

export const useUpdateNews = () => {
  const queryClient = useQueryClient();
console.log(555 );

  return useMutation({
    mutationFn: updateNews,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsList"],
        queryKey: ["news-detail"],
      });
    },
  });
};