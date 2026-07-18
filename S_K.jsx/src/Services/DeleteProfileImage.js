import { axiosInstance } from "./interceptor";

async function DeleteProfileImage(itemId) {
  try {
    const formData = new FormData();

    formData.append("DeleteEntityId", itemId);

    const { data } = await axiosInstance.delete(
      "/SharePanel/DeleteProfileImage",
      {
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error deleting profile image:", error);
    throw new Error("خطا در حذف عکس پروفایل");
  }
}

export { DeleteProfileImage };