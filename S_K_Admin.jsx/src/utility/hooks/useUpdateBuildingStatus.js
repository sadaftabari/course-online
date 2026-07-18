import {

    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { updateBuildingStatus } from "../../services/updateBuildingStatus";

export const useUpdateBuildingStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateBuildingStatus,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["building-list"],
            });
        },
    });
};