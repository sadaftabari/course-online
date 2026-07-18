import { axiosInstance } from "./interceptor";

export const getSocialMediaGroup = async () => {
  const response = await axiosInstance.get(
    `/CourseSocialGroup`);

  return response.data;
};