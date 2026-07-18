import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addMyAccounts } from "../Services/addMyAccounts";

export const useAddMyAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addMyAccounts,

    onSuccess: (data) => {
      localStorage.setItem("jwt", data.token);

      queryClient.invalidateQueries({
        queryKey: ["myAccounts"],
      });
    },
  });
};