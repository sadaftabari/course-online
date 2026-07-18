import { axiosInstance } from "./interceptor";

const updateCourseStatus = async ({ StatusId, CourseId }) => {
  const formData = new FormData();

  formData.append("StatusId", StatusId);
  formData.append("CourseId", CourseId);

  const { data } = await axiosInstance.put(
    "/Course/UpdateCourseStatus",
    formData
  );

  return data;
};

export default updateCourseStatus;