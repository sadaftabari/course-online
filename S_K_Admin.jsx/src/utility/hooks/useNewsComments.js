import { useQuery } from "@tanstack/react-query";
import { getNewsComments } from "../../services/getNewsComments";

export const useNewsComments = (newsId) => {
    return useQuery({
        queryKey: ["news-comments", newsId],
        queryFn: () => getNewsComments(newsId),
        enabled: !!newsId, // فقط وقتی newsId وجود دارد اجرا شود
    });
};