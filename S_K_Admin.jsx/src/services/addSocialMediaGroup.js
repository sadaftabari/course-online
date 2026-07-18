import { axiosInstance } from "./interceptor";

export const addSocialMediaGroup = async (data) => {
  const response = await axiosInstance.post("/CourseSocialGroup", data);

  return response.data;
};