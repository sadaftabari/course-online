import { axiosInstance } from "./interceptor";

async function GetTeachers() {

    try {

        const { data } = await axiosInstance.get(
            "/Home/GetTeachers"
        );

        return data;

    } catch (error) {

        console.error("Error fetching courses:", error);

        throw error;
    }
}

export { GetTeachers };