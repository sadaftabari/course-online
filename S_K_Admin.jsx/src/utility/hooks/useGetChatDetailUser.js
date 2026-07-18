import { useQuery } from "@tanstack/react-query";
import { getChatDetailUser } from "../../services/getChatDetailUser";

export const useGetChatDetailUser = (id) => {
    return useQuery({
        queryKey: ["chatDetailUser", id],

        queryFn: () => getChatDetailUser(id),

        enabled: !!id,
    });
};