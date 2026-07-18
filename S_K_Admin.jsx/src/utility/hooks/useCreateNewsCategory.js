import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postCreateNewsCategory } from "../../services/postCreateNewsCategory";

export const useCreateNewsCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postCreateNewsCategory,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["news-categories"],
       
      });
    },
  });
};