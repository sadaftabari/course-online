import { axiosInstance } from "./interceptor";



export const updateCourse = async (formData) => {

    console.log(123, formData);

    const { data } = await await axiosInstance.put(

        "/Course",

        formData,

        {

            headers: {

                "Content-Type": "multipart/form-data",

            },

        }

    );

    return data;

};