import { useQuery } from "@tanstack/react-query";
import { getCoursePaymentDetails } from "../../services/getCoursePaymentDetails";

export const useCoursePaymentDetails = (id) => {


  
  return useQuery({
    queryKey: ["course-payment", id],
    queryFn: () => getCoursePaymentDetails(id),
    enabled: !!id,
  });
};