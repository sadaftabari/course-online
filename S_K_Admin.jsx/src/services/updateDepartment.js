import { axiosInstance } from "./interceptor";



export const updateDepartment = async (body) => {
    const { data } = await axiosInstance.put("/Department", body);
    return data;
};