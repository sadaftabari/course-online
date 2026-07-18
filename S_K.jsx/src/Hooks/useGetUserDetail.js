// Hooks/useGetUserDetail.js

import { useQuery } from "@tanstack/react-query";
import { GetUserDetail } from "../Services/GetUserDetail";

export const useGetUserDetail = () => {
  return useQuery({
    queryKey: ["userDetail"],
    queryFn: GetUserDetail,
  });
};