import { axiosInstance } from "./interceptor";

export const getChatDetailUser = async (id) => {
     console.log("Service Run", id);    
    const response = await axiosInstance.get(
        `/ticket/message/chatDetailUser/${id}`
    );
    console.log("Full Response:", response);
    console.log("Response Data:", response.data);   
    return response.data;
};