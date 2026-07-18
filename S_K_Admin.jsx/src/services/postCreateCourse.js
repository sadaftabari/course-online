import { axiosInstance } from "./interceptor";

export const postCreateCourse = async (formData) => {
 const { data } = await await axiosInstance.post(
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