import { axiosInstance } from "./interceptor";

export const getAdminScheduals = async ({
    startDate,
    endDate,
    courseId
} = {}) => {

    const params = {};

    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    if (courseId) params.courseId = courseId;


    const response = await axiosInstance.get(
        "/Schedual/GetAdminScheduals",
        {
            params
        }
    );

    return response.data;
};