import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postaddUserAccess } from "../../services/postaddUserAccess";

export const useAddUserAccess = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: postaddUserAccess,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["UserDetails"],
            });
        },
    });
};