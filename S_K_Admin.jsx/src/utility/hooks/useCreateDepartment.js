import {

    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { postAddDepartment } from "../../services/postAddDepartment";

export const useCreateDepartment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: postAddDepartment,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["department-list"],
            });
        },
    });
};