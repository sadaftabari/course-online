import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postCreateNews } from "../../services/postCreateNews";

export const useCreateNews = () => {
  const queryClient = useQueryClient();
console.log(222);

  return useMutation({
    mutationFn: postCreateNews,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsList"],
      });
    },
  });
};