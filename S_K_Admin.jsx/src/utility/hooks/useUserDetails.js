import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../../services/getUserDetails";

const useUserDetails = (userId) => {
  return useQuery({
    queryKey: ["UserDetails", userId],
    queryFn: () => getUserDetails(userId),
    enabled: !!userId,
  });
};

export default useUserDetails;