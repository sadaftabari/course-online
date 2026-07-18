import {

    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { postAddBuildings } from "../../services/postAddBuildings";

export const useCreateBuilding = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: postAddBuildings,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["building-list"],
            });
        },
    });
};