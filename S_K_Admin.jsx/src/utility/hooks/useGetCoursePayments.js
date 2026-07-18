import { useQuery } from "@tanstack/react-query";
import getCoursePayments from "../../services/getCoursePayments";


export const useGetCoursePayments = (courseIds = []) => {
    return useQuery({
        queryKey: ["course-payments", courseIds],
        queryFn: async () => {
            if (!courseIds.length) return [];
 
            const results = await Promise.all(
                courseIds.map((id) => getCoursePayments(id))
            );
 
            return results.flat();
        },
        enabled: courseIds.length > 0
    });
};