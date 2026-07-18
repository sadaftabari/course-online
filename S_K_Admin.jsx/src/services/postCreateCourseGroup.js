
import { axiosInstance } from "./interceptor";

export const postCreateCourseGroup = async (values) => {
  const formData = new FormData();

  formData.append("GroupName", values.groupName);
  formData.append("CourseId", values.CourseId);
  formData.append("GroupCapacity", values.groupCapacity);

  const { data } = await axiosInstance.post("/CourseGroup", formData);

  return data;
};