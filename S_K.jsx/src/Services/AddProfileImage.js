import { axiosInstance } from "./interceptor";

export const AddProfileImage = async (file) => {
  const formData = new FormData();

  formData.append("formFile", file);

  const { data } = await axiosInstance.post(
    "/SharePanel/AddProfileImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};