import {

    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import { updateBuildings } from "../../services/updateBuildings";


export const useUpdateBuilding = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateBuildings,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["building-list"],
            });
        },
    });
};