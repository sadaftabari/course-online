// hooks/useDeleteUser.js

import { useMutation } from "@tanstack/react-query";
import { deleteUser } from "../../services/deleteUser";

export const useDeleteUser = () => {
    return useMutation({
        mutationFn: deleteUser,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["UserDetails"],
                queryKey: ["user-mannage"],
            });
        },  
    });
};