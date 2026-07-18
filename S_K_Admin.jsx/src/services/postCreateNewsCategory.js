import { axiosInstance } from "./interceptor";

export const postCreateNewsCategory = async (formData) => {
  console.log(1);

  const { data } = await axiosInstance.post("/News/CreateNewsCategory", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};