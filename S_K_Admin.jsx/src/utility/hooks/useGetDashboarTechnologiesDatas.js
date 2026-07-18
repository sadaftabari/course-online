import { useQuery } from "@tanstack/react-query";
import { getDashboarTechnologiesDatas } from "../../services/getDashboarTechnologiesDatas";

export const useGetDashboarTechnologiesDatas = () => {
  return useQuery({
    queryKey: ["dashboardTechsData" ],
    queryFn: () => getDashboarTechnologiesDatas(),
  });
};