import { useQuery } from "@tanstack/react-query";
import { getNewsCategories } from "../../services/getNewsCategories";

const useNewsCategories = () => {
  return useQuery({
    queryKey: ["news-categories"],
    queryFn: getNewsCategories,
  });
};

export default useNewsCategories;