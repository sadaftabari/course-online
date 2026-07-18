import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import { updateDepartment } from "../../services/updateDepartment";



export const useUpdateDepartment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateDepartment ,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["department-list"],
            });
        },
    });
};