import { useQuery } from "@tanstack/react-query";
import { getStudentHomeworkList } from "../Services/getStudentHomeworkList";

export const useGetStudentHomeworkList = () => {
  return useQuery({
    queryKey: ["studentHomeworkList"],
    queryFn: getStudentHomeworkList,
  });
};