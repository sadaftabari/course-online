import { axiosInstance } from "./interceptor";

export const getStudentSchedules = async ({
  startDate,
  endDate,
  studentId
}) => {
  const response = await axiosInstance.get(
    "/Schedual/GetStudentScheduals",
    {
      params: {
        startDate,
        endDate,
        StudentId: studentId
      }
    }
  );

  return response.data;
};