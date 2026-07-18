import { axiosInstance } from "./interceptor";

export const getTeacherSchedules = async ({ startDate, endDate }) => {
  const response = await axiosInstance.get(
    "/Schedual/GetAdminScheduals",
    {
      params: {
        startDate,
        endDate
      }
    }
  );

  return response.data;
};