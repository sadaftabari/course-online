import { axiosInstance } from "./interceptor";

export const updateNews = async (formData) => {
  console.log(1);

  const { data } = await axiosInstance.put("/News/UpdateNews", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};