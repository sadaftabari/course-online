import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addSocialMediaGroup } from "../../services/addSocialMediaGroup";

export const useAddSocialMediaGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addSocialMediaGroup,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["socialmediaGroup-list"],
      });
    },
  });
};