import { axiosInstance } from "./interceptor";

export const updateSocialMediaGroup = async (data) => {
  const response = await axiosInstance.put("/CourseSocialGroup", data);

  return response.data;
};