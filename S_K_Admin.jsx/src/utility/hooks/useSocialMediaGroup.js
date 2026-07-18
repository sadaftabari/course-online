import { useQuery } from "@tanstack/react-query";
import { getSocialMediaGroup } from "../../services/getSocialMediaGroup";

export const useSocialMediaGroup = () => {
  return useQuery({
    queryKey: ["socialmediaGroup-list"],
    queryFn: () => getSocialMediaGroup(),
   
  });
};