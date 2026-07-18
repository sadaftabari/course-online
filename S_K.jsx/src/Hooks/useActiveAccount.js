import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activeAccount } from "../Services/activeAccount";

export const useActiveAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activeAccount,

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