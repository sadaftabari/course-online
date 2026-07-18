import { axiosInstance } from "./interceptor";

const getCourseComments = async (courseId) => {
  const { data } = await axiosInstance.get(
    `/Course/GetCourseCommnets/${courseId}`
  );

  return data;
};

export default getCourseComments;