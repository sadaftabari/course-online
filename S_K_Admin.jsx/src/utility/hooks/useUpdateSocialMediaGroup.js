import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { updateSocialMediaGroup } from "../../services/updateSocialMediaGroup";

export const useUpdateSocialMediaGroup = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateSocialMediaGroup,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["socialmediaGroup-list"],
            });
        },
    });
};