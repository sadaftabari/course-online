import { useQuery } from "@tanstack/react-query";
import { getAdminScheduals } from "../../services/getAdminScheduals";


export const useGetAdminScheduals = ({
    startDate,
    endDate,
    courseId
}) => {
    console.log("HOOK RUN", {
        startDate,
        endDate,
        courseId
    });


    return useQuery({
        queryKey: [
            "adminScheduals",
            startDate,
            endDate,
            courseId
        ],

        queryFn: () =>
            getAdminScheduals({
                startDate,
                endDate,
                courseId
            }),

        // enabled: !!startDate && !!endDate,

        staleTime: 1000 * 60 * 5,
    });

};