import { axiosInstance } from "./interceptor";



export const postAddDepartment = async (body) => {
    const { data } = await axiosInstance.post("/Department", body);
    return data;
};