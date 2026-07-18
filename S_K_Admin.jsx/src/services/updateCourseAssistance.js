import { axiosInstance } from "./interceptor";

const updateCourseAssistance = async (data) => {
  const response = await axiosInstance.put("/CourseAssistance", data);
  return response.data;
};

export default updateCourseAssistance;