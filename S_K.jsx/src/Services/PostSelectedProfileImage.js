import { axiosInstance } from "./interceptor";

export const PostSelectedProfileImage = async (selectpicId) => {
  const formData = new FormData();

  formData.append("ImageId", selectpicId);

  const { data } = await axiosInstance.post(
    "/SharePanel/SelectProfileImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};