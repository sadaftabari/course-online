import { axiosInstance } from "./interceptor";

export const postCreateNews = async (formData) => {
  console.log(2);

  const { data } = await axiosInstance.post("/News/CreateNews", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};