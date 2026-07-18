import { axiosInstance } from "./interceptor";



export const postAddBuildings = async (body) => {
    const { data } = await axiosInstance.post("/Building", body);
    return data;
};