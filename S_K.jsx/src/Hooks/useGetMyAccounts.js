import { useQuery } from "@tanstack/react-query";
import { getMyAccounts } from "../Services/getMyAccounts";

export const useGetMyAccounts = () => {
  return useQuery({
    queryKey: ["myAccounts"],
    queryFn: getMyAccounts,
  });
};