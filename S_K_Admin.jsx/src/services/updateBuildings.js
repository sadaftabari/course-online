import { axiosInstance } from "./interceptor";
export const updateBuildings = async (body) => {
    const { data } = await axiosInstance.put("/Building", body);
    return data;
};