import { useMutation, useQueryClient } from "@tanstack/react-query";
import deleteCourse from "../../services/deleteCourse";
import { Navigate, useNavigate } from "react-router-dom";

export const useDeleteCourse = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: deleteCourse,

    onSuccess: () => {
      queryClient.invalidateQueries(["courseList"]);
       Navigate("/courses");
    },

    onError: (err) => {
      console.error("Delete Course Error:", err);
    },
  });
};