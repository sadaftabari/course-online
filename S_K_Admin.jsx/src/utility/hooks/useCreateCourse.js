import { useMutation , useQueryClient } from "@tanstack/react-query";
import { postCreateCourse } from "../../services/postCreateCourse";


export const useCreateCourse = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: postCreateCourse,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseList"],
        exact: false
      })
    }
  })
}