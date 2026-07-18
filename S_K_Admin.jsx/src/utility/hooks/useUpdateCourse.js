import { useMutation , useQueryClient } from "@tanstack/react-query";
import { updateCourse } from "../../services/updateCourse";


export const useUpdateCourse = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateCourse,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseList"],
        queryKey: ["course"],
        exact: false
      })
    }
  })
}