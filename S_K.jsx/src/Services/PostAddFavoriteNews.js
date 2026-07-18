import { axiosInstance } from "./interceptor";

export const AddFavoriteNews = async (newsId) => {
    try {
        const { data } = await axiosInstance.post(
            `/News/AddFavoriteNews?NewsId=${newsId}`
        );

        return data;
    } catch (error) {
        console.log("API Error:", error.response?.data);
        throw error;
    }
};