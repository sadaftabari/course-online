import { axiosInstance } from "./interceptor";



export const updateBuildingStatus = async (body) => {
    const { data } = await axiosInstance.put("/Building/Active", body);
    return data;
};