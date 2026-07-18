import { useQuery } from "@tanstack/react-query";
import { getDashboarsDatas } from "../../services/getDashboarsDatas";

export const useGetDashboarsDatas = () => {
  return useQuery({
    queryKey: ["dashboardData" ],
    queryFn: () => getDashboarsDatas(),
  });
};