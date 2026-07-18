import { axiosInstance } from "./interceptor";

export const getStudentScheduleById = async (SchedualId) => {
  const response = await axiosInstance.get(
    `/Schedual/GetStudentScheduals/${SchedualId}`
  );

  return response.data;
};