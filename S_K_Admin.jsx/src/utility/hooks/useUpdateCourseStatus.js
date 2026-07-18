import { useMutation, useQueryClient } from "@tanstack/react-query";
import updateCourseStatus from "../../services/updateCourseStatus";

export const useUpdateCourseStatus = () => {
      const queryClient = useQueryClient()
    return useMutation({
        mutationFn: updateCourseStatus,


        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["courseList"],
                queryKey: ["course"],
                exact: false
            })
        }
    });
};