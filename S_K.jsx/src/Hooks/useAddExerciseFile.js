import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addExerciseFile } from "../Services/addExerciseFile";

export const useAddExerciseFile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addExerciseFile,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentHomeworkList"],
      });
    },
  });
};