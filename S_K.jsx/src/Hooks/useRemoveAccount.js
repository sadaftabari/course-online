import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeAccount } from "../Services/removeAccount";

export const useRemoveAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeAccount,

    onSuccess: (data) => {
      if (data?.token) {
        localStorage.setItem("jwt", data.token);
      }
 queryClient.invalidateQueries({
        queryKey: ["userDetail"],
      });
      queryClient.invalidateQueries({
        queryKey: ["myAccounts"],
      });
    },
  });
};